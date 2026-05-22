export default async function Alluser() {
  const url = `http://localhost:3000/users`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
}

export async function createuser(userdata) {
  const url = `http://localhost:3000/users`;

  const body = JSON.stringify(userdata);
  const response = await fetch(url, {
    method: "POST",
    body: body,

    headers: {
      "content-Type": "application/json",
    },
  });
  const data = await response.json();
}
