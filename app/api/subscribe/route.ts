import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
    }

    // Submit to Beehiiv if credentials are configured
    const beehiivApiKey = process.env.BEEHIIV_API_KEY;
    const beehiivPublicationId = process.env.BEEHIIV_PUBLICATION_ID;

    if (beehiivApiKey && beehiivPublicationId) {
      const beehiivRes = await fetch(
        `https://api.beehiiv.com/v2/publications/${beehiivPublicationId}/subscriptions`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${beehiivApiKey}`,
          },
          body: JSON.stringify({
            email,
            reactivate_existing: true,
            send_welcome_email: true,
            utm_source: 'nontargetstandout',
            utm_medium: 'website',
            utm_campaign: 'playbook_gate',
            referring_site: 'nontargetstandout.com',
          }),
        }
      );

      if (!beehiivRes.ok) {
        const data = await beehiivRes.json().catch(() => ({}));
        console.error('Beehiiv error:', beehiivRes.status, data);
        // Don't fail the whole request if Beehiiv has a hiccup.
        // Still grant playbook access so the user isn't blocked.
      }
    }

    // Set cookie to grant access to the playbook
    const cookieStore = await cookies();
    cookieStore.set('nts_access', '1', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 365, // 1 year
      path: '/',
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Subscribe error:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
