'use client';
import { updateUserData } from "./actions";
import { useState } from "react";

export default function Home() {

  const [name, setName] = useState("Guest");
  const [email, setEmail] = useState("anonymous@example.com");

  const onSubmit = async () => {
    const newName = (document.querySelector('input[name="name"]') as HTMLInputElement).value;
    const newEmail = (document.querySelector('input[name="email"]') as HTMLInputElement).value;
    const res = await updateUserData(newName, newEmail);
    setName(res.name);
    setEmail(res.email);
    console.log("User data updated on client:", res);
  }

  return (
    <html>
      <body>
        <div>
          <h1>Welcome to the Sample Page</h1>
          <h2>{"Your Name: " + name}</h2>
          <h2>{"Your Email: " + email}</h2>

          <form action={onSubmit}>
            <input type="text" name="name" placeholder="Enter your name" defaultValue={name} required />
            <input type="email" name="email" placeholder="Enter your email" defaultValue={email} required />
            <button type="submit">Update Info</button>
          </form>
        </div>
      </body>
    </html>
  );
}
