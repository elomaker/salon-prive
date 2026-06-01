export default async (req) => {
  const body = await req.json();
  
  const SIO_KEY = "7r1gql8c9kswjzx1nwz15rjd23lxi7b23o6soclqlbkhu110fz661d09pxdroy19";
  const TAG_ID  = "1939136";

  const contact = await fetch("https://api.systeme.io/api/contacts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-API-Key": SIO_KEY
    },
    body: JSON.stringify({
      email: body.email,
      firstName: body.prenom
    })
  }).then(r => r.json());

  if (contact.id) {
    await fetch(`https://api.systeme.io/api/contacts/${contact.id}/tags`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-Key": SIO_KEY
      },
      body: JSON.stringify({ tagId: Number(TAG_ID) })
    });
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*"
    }
  });
};

export const config = { path: "/api/submit" };