// Follow this setup guide to integrate the Deno language server with your editor:
// https://deno.land/manual/getting_started/setup_your_environment
// This enables autocomplete, go to definition, etc.

// @ts-ignore
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

// @ts-ignore
const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// @ts-ignore
serve(async (req: any) => {
  // Trata a requisição de preflight do CORS (OPTIONS)
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { email_to, workspace_name, inviter_name, invite_link } = await req.json();

    if (!RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY não está configurada nas Edge Functions.");
    }

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_API_KEY}`
      },
      body: JSON.stringify({
        from: 'Coneccta App <onboarding@resend.dev>', // Usando domínio de testes do Resend por padrão
        to: [email_to],
        subject: `${inviter_name} convidou você para colaborar no Coneccta`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 500px; margin: 40px auto; padding: 40px; border: 1px solid #eaeaea; border-radius: 12px; background-color: #ffffff; box-shadow: 0 4px 20px rgba(0,0,0,0.05);">
            <div style="text-align: center; margin-bottom: 30px;">
              <h1 style="margin: 0; color: #111827; font-size: 24px; font-weight: 700; letter-spacing: -0.5px;">Coneccta.</h1>
            </div>
            <h2 style="color: #111827; font-size: 20px; margin-bottom: 16px; font-weight: 600;">Você foi convidado! 🚀</h2>
            <p style="font-size: 16px; color: #4b5563; line-height: 1.6; margin-bottom: 24px;">
              <strong>${inviter_name}</strong> acabou de te convidar para colaborar na equipe <strong>${workspace_name}</strong> no Coneccta, a plataforma premium de gestão e produtividade.
            </p>
            <div style="text-align: center; margin: 36px 0;">
              <a href="${invite_link}" style="background-color: #3b82f6; color: #ffffff; padding: 14px 28px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 15px; display: inline-block;">
                Acessar Plataforma
              </a>
            </div>
            <hr style="border: none; border-top: 1px solid #eaeaea; margin: 32px 0;" />
            <p style="font-size: 13px; color: #9ca3af; text-align: center;">
              Se você não esperava por este e-mail, pode ignorá-lo tranquilamente.
            </p>
          </div>
        `
      })
    });

    const data = await res.json();

    if (res.ok) {
      return new Response(JSON.stringify(data), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    } else {
      console.error("Resend Error:", data);
      return new Response(JSON.stringify({ error: data }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

  } catch (err: any) {
    console.error("Internal Function Error:", err);
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});
