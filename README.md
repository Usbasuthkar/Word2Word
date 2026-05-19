# Word2Word

Word2Word is a real-time AI-powered speech translation app built with Expo and React Native.  
The app continuously listens to the user's speech, detects when the speaker stops talking, translates the spoken content into a selected target language, and speaks the translated output back to the user.

## Features

- 🎙️ Continuous speech listening
- 🌍 Real-time language translation
- 🔊 Text-to-speech playback
- 🧠 AI-powered translation using LangChain
- 📱 Built with Expo + React Native
- ⚡ Simple and minimal UI

## Tech Stack

- Expo
- React Native
- TypeScript
- LangChain
- expo-speech-recognition
- expo-av

## Installation

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npx expo start
```

## Environment Variables

Create a `.env` file in the root directory and add:

```env
LANGCHAIN_API_KEY=your_langchain_api_key
MODEL_PROVIDER_API_KEY=your_model_provider_api_key
```

## How It Works

1. Select the target language.
2. Press the start button.
3. The app continuously listens to speech.
4. Once the speaker pauses or stops talking:
   - Speech is converted to text
   - Text is translated into the selected language
   - The translated result is spoken back to the user

## Project Structure

The project follows the standard Expo folder structure.

## Future Improvements

Potential future enhancements:

- Support for more AI providers
- Conversation history
- Offline speech recognition
- Better silence detection
- Multi-speaker support

## Author

Built by **Ujwal Basuthkar**

## License

This project is open source and available for learning and personal use.