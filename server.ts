import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_GENDERS = new Set([
  'Female',
  'Male',
  'Non-binary',
  'Prefer not to say',
]);

const ALLOWED_PROGRAMS = new Set([
  'B.S. Computer Science',
  'M.S. Software Engineering',
  'M.S. Data Science & Analytics',
  'Full-Stack Web Engineering Diploma',
  'Cybersecurity & Cloud Systems Certificate',
  'Human-Computer Interaction Program',
]);

const ALLOWED_QUALIFICATIONS = new Set([
  'High School Diploma / Higher Secondary',
  'Associate Degree / Polytechnic Diploma',
  "Bachelor's Degree (B.S. / B.E. / B.Tech / B.A.)",
  "Master's Degree (M.S. / M.E. / M.Tech / M.A.)",
  'Doctoral / Post-Graduate Research',
]);

const ALLOWED_SKILLS = new Set([
  'HTML5',
  'CSS3',
  'JavaScript',
  'jQuery',
  'PHP',
  'SQL / MySQL',
  'React',
  'Python',
  'Git & GitHub',
  'Cloud Deployment',
]);

interface StoredApplication {
  referenceId: string;
  submittedAt: string;
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  formattedDob: string;
  gender: string;
  program: string;
  qualification: string;
  institution: string;
  graduationYear: string;
  gpa: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  formattedAddress: string;
  skills: string[];
  portfolioUrl: string;
  statement: string;
  photoDataUrl: string;
  declaration: boolean;
}

const MAX_STORED_APPLICATIONS = 50;
const applications: StoredApplication[] = [];

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLength);
}

function isValidHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function isValidImageDataUrl(raw: string): boolean {
  if (!raw) {
    return true;
  }
  if (raw.length > 2_800_000) {
    return false;
  }
  return /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(raw);
}

function formatReadableDate(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) {
    return isoDate;
  }
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const dateObj = new Date(Date.UTC(year, month, day));
  if (Number.isNaN(dateObj.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(dateObj);
}

function generateReferenceId(): string {
  const year = new Date().getUTCFullYear();
  const suffix = crypto.randomInt(1000, 9999);
  return `MRD-${year}-${suffix}`;
}

async function createServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '3mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.get('/api/applications', (_req, res) => {
    res.json({ applications });
  });

  app.post('/api/applications', (req, res) => {
    const body = req.body && typeof req.body === 'object' ? (req.body as Record<string, unknown>) : {};
    const errors: Record<string, string> = {};

    const fullName = cleanText(body.fullName, 100);
    const email = cleanText(body.email, 120).toLowerCase();
    const phone = cleanText(body.phone, 24);
    const dob = cleanText(body.dob, 10);
    const gender = cleanText(body.gender, 40);
    const program = cleanText(body.program, 80);
    const qualification = cleanText(body.qualification, 80);
    const institution = cleanText(body.institution, 150);
    const graduationYear = cleanText(body.graduationYear, 4);
    const gpa = cleanText(body.gpa, 24);
    const street = cleanText(body.street, 180);
    const city = cleanText(body.city, 80);
    const state = cleanText(body.state, 80);
    const postalCode = cleanText(body.postalCode, 20);
    const country = cleanText(body.country, 80);
    const portfolioUrl = cleanText(body.portfolioUrl, 240);
    const statement = cleanText(body.statement, 1500);
    const photoDataUrl = typeof body.photoDataUrl === 'string' ? body.photoDataUrl.trim() : '';
    const declaration = body.declaration === true;

    const rawSkills = Array.isArray(body.skills) ? body.skills : [];
    const skills = Array.from(
      new Set(
        rawSkills
          .map((item) => cleanText(item, 40))
          .filter((item) => item.length > 0 && ALLOWED_SKILLS.has(item)),
      ),
    );

    if (fullName.length < 2) {
      errors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }
    const digitCount = phone.replace(/\D/g, '').length;
    if (digitCount < 7 || digitCount > 15 || !/^[+\d\s().-]+$/.test(phone)) {
      errors.phone = 'Please enter a valid contact number (7 to 15 digits).';
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) {
      errors.dob = 'Please select a valid date of birth.';
    } else {
      const parsedDob = new Date(`${dob}T00:00:00Z`);
      const nowYear = new Date().getUTCFullYear();
      const dobYear = parsedDob.getUTCFullYear();
      if (Number.isNaN(parsedDob.getTime()) || dobYear < nowYear - 100 || dobYear > nowYear - 12) {
        errors.dob = 'Please enter a valid date of birth (age 12 to 100).';
      }
    }
    if (!ALLOWED_GENDERS.has(gender)) {
      errors.gender = 'Please select a gender option.';
    }
    if (!ALLOWED_PROGRAMS.has(program)) {
      errors.program = 'Please select a program to apply for.';
    }
    if (!ALLOWED_QUALIFICATIONS.has(qualification)) {
      errors.qualification = 'Please select your highest qualification.';
    }
    if (institution.length < 2) {
      errors.institution = 'Please enter your previous school or institution.';
    }
    const yearNum = Number(graduationYear);
    if (!/^\d{4}$/.test(graduationYear) || yearNum < 1960 || yearNum > 2032) {
      errors.graduationYear = 'Enter a graduation year between 1960 and 2032.';
    }
    if (street.length < 4) {
      errors.street = 'Please enter your street address.';
    }
    if (city.length < 2) {
      errors.city = 'Please enter your city.';
    }
    if (state.length < 2) {
      errors.state = 'Please enter your state or province.';
    }
    if (postalCode.length < 3) {
      errors.postalCode = 'Please enter a valid postal code.';
    }
    if (country.length < 2) {
      errors.country = 'Please enter your country.';
    }
    if (skills.length === 0) {
      errors.skills = 'Select at least one technical skill or area of interest.';
    }
    if (portfolioUrl && !isValidHttpUrl(portfolioUrl)) {
      errors.portfolioUrl = 'Portfolio URL must start with http:// or https://.';
    }
    if (statement.length < 20) {
      errors.statement = 'Please write at least 20 characters in your statement of purpose.';
    }
    if (!isValidImageDataUrl(photoDataUrl)) {
      errors.photoDataUrl = 'Photo must be a valid PNG, JPEG, or WebP image under 2 MB.';
    }
    if (!declaration) {
      errors.declaration = 'You must confirm the declaration before submitting.';
    }

    if (Object.keys(errors).length > 0) {
      res.status(400).json({
        error: 'Please review the highlighted fields and try again.',
        errors,
      });
      return;
    }

    let referenceId = generateReferenceId();
    while (applications.some((item) => item.referenceId === referenceId)) {
      referenceId = generateReferenceId();
    }

    const formattedAddress = `${street}\n${city}, ${state} ${postalCode}\n${country}`;
    const submittedAt = new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());

    const record: StoredApplication = {
      referenceId,
      submittedAt,
      fullName,
      email,
      phone,
      dob,
      formattedDob: formatReadableDate(dob),
      gender,
      program,
      qualification,
      institution,
      graduationYear,
      gpa,
      street,
      city,
      state,
      postalCode,
      country,
      formattedAddress,
      skills,
      portfolioUrl,
      statement,
      photoDataUrl,
      declaration: true,
    };

    applications.unshift(record);
    if (applications.length > MAX_STORED_APPLICATIONS) {
      applications.pop();
    }

    res.status(201).json({ application: record });
  });

  const isProduction = process.env.NODE_ENV === 'production';
  const distDir = path.resolve(__dirname, 'dist');

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Meridian Registry listening on http://localhost:${port}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
