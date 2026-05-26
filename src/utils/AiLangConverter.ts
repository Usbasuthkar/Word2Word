import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { ChatGroq } from '@langchain/groq';

const model = new ChatGroq({
        model: "llama-3.3-70b-versatile",
        temperature: 0.9,
        apiKey:process.env.EXPO_PUBLIC_GROQ_API_KEY,
    });

const system_instruction = new SystemMessage(
    `You are language expert and and convert any given sentence to any speicified language.
    JUST GIVE THE TRANSLATED SENTENCE WITHOUT ANY OTHER TEXT. DO NOT SAY ANYTHING OTHER THAN THE 
    TRANSLATED SENTENCE. MAKE SURE THE TRANSLATED LANGUAGE IS A LANGUAGE SPOKEN BY LOCALS`
)

const human_message = (statment:string,language:string)=>{
    const sentence = new HumanMessage(
        `Convert the following statement to ${language}: ${statment}`
    )

return sentence
}

export const AiLangConverter = async (statement:string,language:string)=>{
    return await model.invoke([system_instruction,human_message(statement,language)])
}
