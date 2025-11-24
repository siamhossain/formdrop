"use server";

import prisma from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";

// class UsernotFoundErr extends Error {}

export async function GetFormStats() {
    const user = await currentUser();
    if (!user){
        // This is where the error trace points, but the real issue is likely below
        // throw new UsernotFoundErr(); 
        // throw new Error("User not found or not authenticated."); 
    }

    // FIX: Removed the extra `{` before the aggregate configuration
    const stats =  await prisma.form.aggregate({ 
        // where: {
        //     userId: user.id,
        // },
        _sum: {
            visits: true,
            submissions: true
        }
    }); // Added semicolon for best practice

    const visits = stats._sum.visits || 0;
    const submissions = stats._sum.submissions || 0;

    let submissionRate = 0;

    if (visits > 0) {
        submissionRate = (submissions / visits) * 100; 
    }

    const bounceRate = 100 - submissionRate;

    return {
        visits, submissions, submissionRate, bounceRate
    }
}
