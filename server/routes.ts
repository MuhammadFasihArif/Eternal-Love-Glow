import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // === Love Notes ===
  app.get(api.loveNotes.list.path, async (req, res) => {
    const notes = await storage.getLoveNotes();
    res.json(notes);
  });

  app.post(api.loveNotes.create.path, async (req, res) => {
    try {
      const input = api.loveNotes.create.input.parse(req.body);
      const note = await storage.createLoveNote(input);
      res.status(201).json(note);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // === Coupons ===
  app.get(api.coupons.list.path, async (req, res) => {
    const coupons = await storage.getCoupons();
    res.json(coupons);
  });

  app.patch(api.coupons.redeem.path, async (req, res) => {
    const id = Number(req.params.id);
    const updated = await storage.redeemCoupon(id);
    if (!updated) {
      return res.status(404).json({ message: "Coupon not found" });
    }
    res.json(updated);
  });

  app.patch(api.coupons.reset.path, async (req, res) => {
    const id = Number(req.params.id);
    const updated = await storage.resetCoupon(id);
    if (!updated) {
      return res.status(404).json({ message: "Coupon not found" });
    }
    res.json(updated);
  });


  // === Memories ===
  app.get(api.memories.list.path, async (req, res) => {
    const memories = await storage.getMemories();
    res.json(memories);
  });

  app.patch(api.memories.update.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const updated = await storage.updateMemory(id, req.body);
      if (!updated) {
        return res.status(404).json({ message: "Memory not found" });
      }
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Seed Data function
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingNotes = await storage.getLoveNotes();
  if (existingNotes.length === 0) {
    await storage.createLoveNote({ content: "I love the way you smile every morning.", category: "sweet" });
    await storage.createLoveNote({ content: "You are my safe space.", category: "deep" });
    await storage.createLoveNote({ content: "Remember that time we got lost and just laughed about it?", category: "memory" });
    await storage.createLoveNote({ content: "Your cooking is amazing!", category: "funny" });
    await storage.createLoveNote({ content: "I promise to always support your dreams.", category: "promise" });
    await storage.createLoveNote({ content: "Chillax Janam, Ive got you covered my baby InShaAllah Allah Tala Sab Khair Kareyga", category: "reassurance" });
  }

  const existingCoupons = await storage.getCoupons();
  if (existingCoupons.length === 0) {
    await storage.createCoupon({ title: "Unlimited Hugs", description: "Redeem for a long, warm hug anytime.", emoji: "🤗" });
    await storage.createCoupon({ title: "Dinner Date", description: "My treat! You pick the place.", emoji: "🍽️" });
    await storage.createCoupon({ title: "Massage", description: "15 minute shoulder rub.", emoji: "💆‍♀️" });
    await storage.createCoupon({ title: "Movie Night", description: "You pick the movie and snacks.", emoji: "🍿" });
    await storage.createCoupon({ title: "Yes Day", description: "I have to say yes to (reasonable) requests for one day.", emoji: "✨" });
  }

  const existingMemories = await storage.getMemories();
  if (existingMemories.length === 0) {
    await storage.createMemory({ title: "First Date", description: "The day it all started. I was so nervous!", date: "Day 1", order: 1 });
    await storage.createMemory({ title: "Our First Trip", description: "Exploring new places with you is my favorite adventure.", date: "Summer 2024", order: 2 });
    await storage.createMemory({ title: "The Proposal", description: "The happiest moment of my life.", date: "Forever", order: 3 });
  }
}
