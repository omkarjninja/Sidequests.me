import { NextResponse } from "next/server";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../../src/lib/firebase";

const quests = [
  "Watch a sunrise from a new spot",
  "Take a different route home and explore",
  "Visit a town you've never walked around",
  "Sit quietly by the nearest body of water",
  "Take a solo 'main character' walk",
  "Climb the highest viewpoint nearby",
  "Take 10 beautiful photos of ordinary things",
  "Visit a free museum or gallery",
  "Try geocaching",
  "Read a book from a new genre",
  "Learn 20 phrases in a new language",
  "Memorise a poem",
  "Complete a free online course",
  "Learn to cook a signature dish",
  "Practise handwriting for 30 days",
  "Start a 30-day push-up or plank challenge",
  "Take cold showers for one week",
  "Learn basic first aid",
  "Improve a skill you've been avoiding",
  "Write a short story in one sitting",
  "Sketch something badly for fun",
  "Start a '1 idea a day' notebook",
  "Record a voice memo for future you",
  "Shoot a 60-second short film",
  "Create a playlist for a specific mood",
  "Try black & white photography",
  "Write a letter you'll never send",
  "Paint something abstract",
  "Journal daily for 7 days",
  "Call someone you haven't spoken to in years",
  "Give 5 genuine compliments to strangers",
  "Ask someone about their life story",
  "Invite someone for a coffee walk",
  "Do one anonymous act of kindness",
  "Host a games night",
  "Send a thank-you message to someone who shaped you",
  "Visit an older relative and record their stories",
  "Start a small book swap with friends",
  "Join a free local community event",
  "Declutter one drawer completely",
  "Rearrange your room for a fresh start",
  "Follow a morning routine for 7 days",
  "Spend 24 hours without social media",
  "Track spending for one week",
  "Start a small emergency savings buffer",
  "Plan a dream trip in detail",
  "Write a gratitude list for 30 days",
  "Write down your core life values",
  "Set a 90-day personal mission",
];

export async function GET() {
  try {
    const ref = collection(db, "quests");

    await Promise.all(
      quests.map((title) =>
        addDoc(ref, {
          title,
          completed: false,
          createdAt: serverTimestamp(),
        })
      )
    );

    return NextResponse.json({ success: true, added: quests.length });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}