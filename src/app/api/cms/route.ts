import { NextRequest, NextResponse } from "next/server";
import { readStore, writeStore } from "@/lib/storage";
import { getDefaultCmsDatabase } from "@/data/profileData";
import { CmsDatabase } from "@/lib/cmsTypes";
import { isRequestAuthenticated } from "@/lib/auth";

const CMS_KEY = "cms";

function normalizeCmsData(raw: CmsDatabase): CmsDatabase {
  const defaults = getDefaultCmsDatabase();
  return {
    ...defaults,
    ...raw,
    brandOverrides: {
      ...defaults.brandOverrides,
      ...(raw.brandOverrides || {}),
    },
    videos: raw.videos || [],
    experience: raw.experience || defaults.experience,
    rolesAndAffiliations: raw.rolesAndAffiliations || defaults.rolesAndAffiliations,
    education: raw.education || defaults.education,
    projects: raw.projects || defaults.projects,
    events: raw.events || defaults.events,
    sports: raw.sports || defaults.sports,
    insights: raw.insights || defaults.insights,
    achievements: raw.achievements || defaults.achievements,
    certifications: raw.certifications || defaults.certifications,
    bookingSettings: raw.bookingSettings || defaults.bookingSettings,
  };
}

function filterPublished(data: CmsDatabase): CmsDatabase {
  const normalized = normalizeCmsData(data);
  return {
    ...normalized,
    experience: normalized.experience.filter((i) => i.published !== false),
    rolesAndAffiliations: normalized.rolesAndAffiliations.filter(
      (i) => i.published !== false
    ),
    education: normalized.education.filter((i) => i.published !== false),
    projects: normalized.projects.filter((i) => i.published !== false),
    events: normalized.events.filter((i) => i.published !== false),
    sports: normalized.sports.filter((i) => i.published !== false),
    insights: normalized.insights.filter((i) => i.published !== false),
    videos: normalized.videos.filter((i) => i.published !== false),
    achievements: normalized.achievements.filter((i) => i.published !== false),
    certifications: normalized.certifications.filter(
      (i) => i.published !== false
    ),
  };
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const includeDrafts = searchParams.get("includeDrafts") === "1";
    const rawData = await readStore<CmsDatabase>(CMS_KEY, getDefaultCmsDatabase());
    const data = normalizeCmsData(rawData);

    if (includeDrafts && isRequestAuthenticated()) {
      return NextResponse.json({ ok: true, data });
    }

    return NextResponse.json({ ok: true, data: filterPublished(data) });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to load CMS data" },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    if (!isRequestAuthenticated()) {
      return NextResponse.json(
        { ok: false, error: "Unauthorized. Please log in to CMS admin." },
        { status: 401 }
      );
    }

    const body = (await req.json()) as { data?: CmsDatabase };
    if (!body.data) {
      return NextResponse.json(
        { ok: false, error: "Missing CMS data payload." },
        { status: 400 }
      );
    }

    const nextData: CmsDatabase = {
      ...body.data,
      updatedAt: new Date().toISOString(),
    };

    await writeStore(CMS_KEY, nextData);
    return NextResponse.json({ ok: true, data: nextData });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to save CMS data" },
      { status: 500 }
    );
  }
}
