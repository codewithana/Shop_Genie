export async function getAIRecommendation(req,res,userPrompt,products){
    const GEMINI_KEY =process.env.GEMINI_API_KEY ;
    const url=`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${GEMINI_KEY}`;

    try{
        const geminiPrompt =`
        Here is a list of available products: ${JSON.stringify(products,null,2)}
        Based on the following user request, filter and suggest the best matching products:"${userPrompt}"

        Only return the matching products in JSON format.
        `;

        const response=await fetch(URL,{
            method:"POST",
            headers: { "Content-Type":"application/json"},
            body:JSON.stringify({
                contents:[{ parts:[{text:geminiPrompt}]}],
            }),
        });

        const data= await response.json();
        const aiResponseText = data?.candidates?.[0]?.content?.parts?.text?.trim() || "";

        const cleanedText = aiResponseText.replace(/```json```/g, ``).trim();

        if(!cleanedText){
            return res.status(500).json({success:false, message:"AI response is empty or invalid."});
        }

        let parsedProducts;
        try{
            parsedProducts=JSON.parse(cleanedText);
        }catch(error){
            return res.status(500).json({ success: false, message: "Failed to parse AI response"});
        }

        return {success: false, products: parsedProducts};
    }catch(error){
        res.status(500).json({success:false,message:"Internal server error."});
    }
}   