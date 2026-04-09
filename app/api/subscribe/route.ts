import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
    }

    // Submit to Loops if API key is configured
    const loopsApiKey = process.env.LOOPS_API_KEY;
    if (loopsApiKey) {
      const loopsRes = await fetch('https://app.loops.so/api/v1/contacts/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${loopsApiKey}`,
        },
        body: JSON.stringify({
          email,
          source: 'NonTargetStandOut',
          subscribed: true,
        }),
      });

      if (!loopsRes.ok) {
        const data = await loopsRes.json().catch(() => ({}));
        // Loops returns 409 if contact already exists. That's fine.
        if (loopsRes.status !== 409) {
          console.error('Loops error:', data);
        }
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
