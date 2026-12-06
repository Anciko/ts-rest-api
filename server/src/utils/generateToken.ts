import type{ Response } from "express";
import jwt from "jsonwebtoken";
import { Types } from "mongoose";

const generateToken = (res: Response, userId: Types.ObjectId) => {

    // JWT Token တစ်ခု ဖန်တီးခြင်း
    const token = jwt.sign(
        { userId }, // Token ထဲမှာ သိမ်းဆည်းမယ့် User ID
        process.env.JWT_SECRET!, // JWT Token ကို Sign လုပ်ဖို့ အသုံးပြုမယ့် Secret Key
        {
            expiresIn: "7d", // Token သက်တမ်းကို ၇ ရက် သတ်မှတ်ခြင်း
        }
    );

    // Browser ထဲမှာ Cookie အဖြစ် JWT Token ကို သိမ်းဆည်းခြင်း
    res.cookie("token", token, {
        httpOnly: true, // JavaScript (document.cookie) ကနေ Cookie ကို တိုက်ရိုက်ဖတ်လို့မရအောင် ကာကွယ်ခြင်း

        secure: process.env.NODE_ENV === "production",
        // Production Environment မှာ HTTPS နဲ့သာ Cookie ပို့ခွင့်ပြုခြင်း
        // Development မှာ HTTP ကိုလည်း အသုံးပြုနိုင်ခြင်း

        sameSite: "none",
        // Cross-site Request တွေမှာလည်း Cookie ပို့ခွင့်ပြုခြင်း
        // Frontend နဲ့ Backend Domain မတူတဲ့အခါ အသုံးဝင်ခြင်း
        // သတိပြုရန်: sameSite: "none" သုံးရင် secure: true လိုအပ်ပါတယ်။ Browser တွေက Secure မဖြစ်တဲ့ Cookie ကို ပယ်ချနိုင်ပါတယ်။ Local HTTP Development အတွက် ဒီ Setting ကို သီးခြားစီမံဖို့ လိုပါတယ်။

        maxAge: 7 * 24 * 60 * 60 * 1000,
        // Cookie သက်တမ်းကို ၇ ရက် သတ်မှတ်ခြင်း
        // 7 ရက် × 24 နာရီ × 60 မိနစ် × 60 စက္ကန့် × 1000 milliseconds
    });

};

export default generateToken;