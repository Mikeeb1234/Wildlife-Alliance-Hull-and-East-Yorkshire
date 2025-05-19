import { Request, Response, NextFunction } from "express";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from "bcrypt";
import { storage } from "./storage";
import { User } from "@shared/schema";

// Configure the local strategy for passport
passport.use(
  new LocalStrategy(async (username, password, done) => {
    try {
      // Find user by username
      const user = await storage.getUserByUsername(username);
      
      if (!user) {
        return done(null, false, { message: "Invalid username or password" });
      }
      
      // Compare passwords
      const match = await bcrypt.compare(password, user.password);
      
      if (!match) {
        return done(null, false, { message: "Invalid username or password" });
      }
      
      return done(null, user);
    } catch (error) {
      return done(error);
    }
  })
);

// Serialize user to session
passport.serializeUser((user: User, done) => {
  done(null, user.id);
});

// Deserialize user from session
passport.deserializeUser(async (id: number, done) => {
  try {
    const user = await storage.getUser(id);
    done(null, user);
  } catch (error) {
    done(error);
  }
});

// Middleware to check if user is authenticated
export const isAuthenticated = (req: Request, res: Response, next: NextFunction) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ message: "Unauthorized" });
};

// Middleware to check if user is admin
export const isAdmin = (req: Request, res: Response, next: NextFunction) => {
  if (req.isAuthenticated() && req.user && (req.user as User).role === "admin") {
    return next();
  }
  res.status(403).json({ message: "Forbidden" });
};

// Middleware to check if user is volunteer or admin
export const isVolunteer = (req: Request, res: Response, next: NextFunction) => {
  if (
    req.isAuthenticated() && 
    req.user && 
    ((req.user as User).role === "volunteer" || (req.user as User).role === "admin")
  ) {
    return next();
  }
  res.status(403).json({ message: "Forbidden" });
};

// Hash password utility function
export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};