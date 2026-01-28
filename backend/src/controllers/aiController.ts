import { Request, Response, NextFunction } from "express";
import { evaluateSpeaking, evaluateWriting, transcribeAudio } from "../services/aiService";

export const evaluateWritingHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { text, taskPrompt, taskType } = req.body as {
      text: string;
      taskPrompt: string;
      taskType: string;
    };

    const evaluation = await evaluateWriting(text, taskType, taskPrompt);
    return res.json({ evaluation });
  } catch (err) {
    return next(err);
  }
};

export const evaluateSpeakingHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { audioUrl, transcript: providedTranscript, taskPrompt, taskType } = req.body as {
      audioUrl?: string;
      transcript?: string;
      taskPrompt: string;
      taskType: string;
    };

    const transcript = providedTranscript ?? (audioUrl ? await transcribeAudio(audioUrl) : "");
    const evaluation = await evaluateSpeaking(transcript, taskType, taskPrompt);
    return res.json({ transcript, evaluation });
  } catch (err) {
    return next(err);
  }
};

export const transcribeHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { audioUrl } = req.body as { audioUrl: string };
    const transcript = await transcribeAudio(audioUrl);
    return res.json({ transcript });
  } catch (err) {
    return next(err);
  }
};
