import axios from "axios";
import https from "https";

const agent = new https.Agent({ rejectUnauthorized: false });

const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJkdWRkdXB1ZGlkZWVwdGhpMzFAZ21haWwuY29tIiwiZXhwIjoxNzU2OTY4Mjk1LCJpYXQiOjE3NTY5NjczOTUsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJlZmY3NWRhMC05YWYyLTRjZTAtOGFmMC1mODk3MzcxZTJlZjkiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJkdWRkdXB1ZGkgZGVlcHRoaSIsInN1YiI6IjJjNTU5OGE4LThkYmYtNGJlOC1hNGQzLTY5OTQ3YjM3MWE3YSJ9LCJlbWFpbCI6ImR1ZGR1cHVkaWRlZXB0aGkzMUBnbWFpbC5jb20iLCJuYW1lIjoiZHVkZHVwdWRpIGRlZXB0aGkiLCJyb2xsTm8iOiIyMmwzMWEwNTQ3IiwiYWNjZXNzQ29kZSI6Ill6dUplVSIsImNsaWVudElEIjoiMmM1NTk4YTgtOGRiZi00YmU4LWE0ZDMtNjk5NDdiMzcxYTdhIiwiY2xpZW50U2VjcmV0IjoiVVp5RFRoZURQUnRLSnRTUiJ9.1vnoMYCfyMLTUqB8ybXs6RIW-xJVoPBq_kC0sfA1c0E";

export const Log = async (level, message) => {
  try {
    await axios.post(
      "https://20.244.56.144/evaluation-service/logs",
      {
        stack: "backend",
        level: "error",
        package: "handler",
        message: "received string,excepted bool",
      },
      {
        headers: {
          Authorization: ACCESS_TOKEN,
        },
        httpsAgent: agent,
      }
    );
    console.log("Log sent successfully");
  } catch (error) {
    console.error("Failed to send log:", error.response?.data || error.message);
  }
};
