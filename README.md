# SheBiz AI - AI Sales Assistant for Women Entrepreneurs

SheBiz AI is a simple, beginner-friendly web application designed to help women in rural areas, ethnic minorities, and older women sell products online easily.

## Features

1.  **Caption Generator**: Create engaging marketing captions for Facebook & TikTok.
2.  **Poster Generator**: Create simple product posters with automatic text overlay.
3.  **Price Suggestion**: Calculate costs and suggested selling prices.
4.  **Customer Reply AI**: Generate friendly responses to common customer questions.
5.  **Learning Assistant**: Simple guides on how to sell online.

## Tech Stack

-   **Frontend**: React, Tailwind CSS, Lucide Icons
-   **Backend**: Node.js, Express
-   **AI**: Google Gemini API

## How to Run Locally

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Set up Environment Variables**:
    Create a `.env` file in the root directory and add your Gemini API key:
    ```env
    GEMINI_API_KEY=your_api_key_here
    ```

3.  **Run the Application**:
    ```bash
    npm run dev
    ```

4.  **Open in Browser**:
    Navigate to `http://localhost:3000`

## Project Structure

-   `/src/components`: Reusable UI components (Button, Card, Input, etc.)
-   `/src/pages`: Main application pages (Home, CaptionGenerator, etc.)
-   `/src/lib`: Utility functions and API services
-   `/server.ts`: Express backend server handling API calls

## License

Apache-2.0
