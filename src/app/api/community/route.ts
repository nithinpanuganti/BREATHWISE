import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import type { CommunityGroup, PollutionReport, PollutionReportCategory, PollutionReportStatus } from '@/types';

export const runtime = 'nodejs';

interface CommunityStore {
  groups: CommunityGroup[];
  reports: PollutionReport[];
}

const DATA_DIR = path.join(process.cwd(), '.data');
const STORE_PATH = path.join(DATA_DIR, 'community-store.json');

const SEED_STORE: CommunityStore = {
  groups: [
    {
      id: 'grp_anand_vihar',
      name: 'Anand Vihar & East Delhi Clean-Air Circle',
      city: 'Delhi NCR',
      description: 'Coordinating school anti-idling pledges, waste-burning vigilance, and carpool rings.',
      memberCount: 342,
      joined: true,
      createdAt: '2026-10-15',
      challengesCount: 4,
    },
    {
      id: 'grp_bengaluru_indiranagar',
      name: 'Indiranagar & Silk Board Green Commuters',
      city: 'Bengaluru',
      description: 'Promoting Namma Metro adoption, cycling corridors, and construction dust covers.',
      memberCount: 218,
      joined: false,
      createdAt: '2026-11-01',
      challengesCount: 3,
    },
  ],
  reports: [
    {
      id: 'rep_sample_1',
      category: 'garbage_burning',
      description: 'Dry leaves & plastic waste burning near service lane park boundary around 7:30 AM.',
      locality: 'Sector 11 Market Perimeter',
      city: 'Gurugram',
      createdAt: '2026-11-27T07:45:00Z',
      status: 'Under review',
      verifiedByCommunityCount: 4,
      isUnverifiedUserReport: true,
    },
    {
      id: 'rep_sample_2',
      category: 'construction_dust',
      description: 'Uncovered sand & cement material piling near main intersection without green mesh netting.',
      locality: 'Patparganj Industrial Road',
      city: 'Delhi NCR',
      createdAt: '2026-11-26T11:20:00Z',
      status: 'Verified',
      verifiedByCommunityCount: 9,
      isUnverifiedUserReport: true,
    },
  ],
};

// In-memory cache fallback if filesystem is read-only (e.g. serverless)
let memoryStore: CommunityStore | null = null;

async function readStore(): Promise<CommunityStore> {
  if (memoryStore) return memoryStore;
  try {
    const raw = await fs.readFile(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as CommunityStore;
    memoryStore = parsed;
    return parsed;
  } catch {
    memoryStore = JSON.parse(JSON.stringify(SEED_STORE));
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(STORE_PATH, JSON.stringify(memoryStore, null, 2), 'utf-8');
    } catch {
      // Read-only filesystem fallback uses memoryStore
    }
    return memoryStore!;
  }
}

async function writeStore(store: CommunityStore): Promise<void> {
  memoryStore = store;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(STORE_PATH, JSON.stringify(store, null, 2), 'utf-8');
  } catch {
    // Graceful no-op on read-only serverless fs
  }
}

export async function GET() {
  const store = await readStore();
  return NextResponse.json(store);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const store = await readStore();

    if (body.action === 'create_group') {
      const name = String(body.name || '').trim().slice(0, 80);
      const city = String(body.city || 'India').trim().slice(0, 40);
      const description = String(body.description || 'Local clean-air community circle.').trim().slice(0, 240);
      if (!name) {
        return NextResponse.json({ error: 'Community name is required' }, { status: 400 });
      }
      const newGroup: CommunityGroup = {
        id: `grp_${Date.now()}`,
        name,
        city,
        description,
        memberCount: 1,
        joined: true,
        createdAt: new Date().toISOString().slice(0, 10),
        challengesCount: 1,
      };
      store.groups.unshift(newGroup);
      await writeStore(store);
      return NextResponse.json({ store, created: newGroup });
    }

    if (body.action === 'toggle_group') {
      const groupId = String(body.groupId || '');
      store.groups = store.groups.map((g) => {
        if (g.id !== groupId) return g;
        const nextJoined = !g.joined;
        return {
          ...g,
          joined: nextJoined,
          memberCount: Math.max(0, g.memberCount + (nextJoined ? 1 : -1)),
        };
      });
      await writeStore(store);
      return NextResponse.json({ store });
    }

    if (body.action === 'submit_report') {
      const category = body.category as PollutionReportCategory;
      const description = String(body.description || '').trim().slice(0, 400);
      const locality = String(body.locality || '').trim().slice(0, 100);
      const city = String(body.city || 'Delhi NCR').trim().slice(0, 50);
      const photoDataUrl = typeof body.photoDataUrl === 'string' ? body.photoDataUrl : undefined;

      if (!description || !locality) {
        return NextResponse.json({ error: 'Description and locality are required.' }, { status: 400 });
      }

      // Validate optional image upload (must be image data URI and < 400KB)
      if (photoDataUrl) {
        const isImage = /^data:image\/(png|jpeg|jpg|webp);base64,/.test(photoDataUrl);
        if (!isImage || photoDataUrl.length > 550_000) {
          return NextResponse.json(
            { error: 'Invalid image format or file too large (max ~400KB PNG/JPEG/WEBP).' },
            { status: 400 }
          );
        }
      }

      const newReport: PollutionReport = {
        id: `rep_${Date.now()}`,
        category,
        description,
        locality,
        city,
        photoDataUrl,
        createdAt: new Date().toISOString(),
        status: 'Submitted',
        verifiedByCommunityCount: 1,
        isUnverifiedUserReport: true,
      };
      store.reports.unshift(newReport);
      await writeStore(store);
      return NextResponse.json({ store, created: newReport });
    }

    if (body.action === 'update_report_status') {
      const reportId = String(body.reportId || '');
      const status = body.status as PollutionReportStatus;
      const allowed: PollutionReportStatus[] = ['Submitted', 'Under review', 'Verified', 'Resolved', 'Rejected'];
      if (!allowed.includes(status)) {
        return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
      }
      store.reports = store.reports.map((r) => (r.id === reportId ? { ...r, status } : r));
      await writeStore(store);
      return NextResponse.json({ store });
    }

    if (body.action === 'verify_report') {
      const reportId = String(body.reportId || '');
      store.reports = store.reports.map((r) => {
        if (r.id !== reportId) return r;
        const nextCount = r.verifiedByCommunityCount + 1;
        return {
          ...r,
          verifiedByCommunityCount: nextCount,
          status: nextCount >= 5 && r.status === 'Submitted' ? 'Under review' : r.status,
        };
      });
      await writeStore(store);
      return NextResponse.json({ store });
    }

    return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Community action failed';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
