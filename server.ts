import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  getDailyRulesForJurisdiction,
  isValidJurisdictionSlug,
  startDailyRulesScheduler,
} from './server/dailyRulesService.ts';
import {
  checkEnquiryRateLimit,
  processClientEnquiry,
  validateEnquiryPayload,
} from './server/enquiryService.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  // Client Business Enquiry Backend Route (routes to contact@bizsetupglobal.com & +919008742316)
  app.post('/api/enquiries', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const rateCheck = checkEnquiryRateLimit(clientIp);
    if (!rateCheck.allowed) {
      if (rateCheck.retryAfterSeconds) {
        res.setHeader('Retry-After', String(rateCheck.retryAfterSeconds));
      }
      res.status(429).json({
        error: 'Too many enquiries submitted from this connection. Please try again shortly.',
      });
      return;
    }

    const validation = validateEnquiryPayload(req.body);
    if (validation.isBot) {
      res.status(201).json({
        referenceId: 'BSG-OK',
        submittedAtIso: new Date().toISOString(),
      });
      return;
    }

    if (!validation.valid || !validation.data) {
      res.status(400).json({
        error: 'Please check the highlighted fields and try again.',
        fieldErrors: validation.fieldErrors ?? {},
      });
      return;
    }

    try {
      const record = await processClientEnquiry(validation.data);
      res.status(201).json({
        referenceId: record.referenceId,
        submittedAtIso: record.submittedAtIso,
        destinationEmail: record.destinationEmail,
        destinationPhone: record.destinationPhone,
        delivery: record.delivery,
      });
    } catch {
      res.status(500).json({
        error:
          'Unable to submit your enquiry right now. Please contact contact@bizsetupglobal.com or call +91 90087 42316 directly.',
      });
    }
  });

  // Daily auto-updated regulatory & statutory rules endpoint
  app.get('/api/rules/:slug', async (req, res) => {
    const rawSlug = typeof req.params.slug === 'string' ? req.params.slug.toLowerCase().trim() : '';
    if (!isValidJurisdictionSlug(rawSlug)) {
      res.status(404).json({ error: 'Jurisdiction not found.' });
      return;
    }

    try {
      const rules = await getDailyRulesForJurisdiction(rawSlug);
      res.setHeader(
        'Cache-Control',
        rules.updates.length > 0 ? 'private, max-age=1800' : 'no-store'
      );
      res.json(rules);
    } catch {
      res.setHeader('Cache-Control', 'no-store');
      res.status(200).json({
        slug: rawSlug,
        countryName: rawSlug,
        updatedForDate: new Date().toISOString().slice(0, 10),
        refreshedAtIso: new Date().toISOString(),
        updates: [],
        sources: [],
      });
    }
  });

  if (isProd) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: 'index.html' }));

    // SPA fallback for client-side jurisdiction routes
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`BSG BizSetupGlobal server listening on http://0.0.0.0:${PORT}`);
    startDailyRulesScheduler();
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
