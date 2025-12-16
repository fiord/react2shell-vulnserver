'use server';

export async function updateUserData(name: string, email: string) {
    console.log("Updating user data:", name, email);

    return { name, email }
}