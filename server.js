import Fastify from 'fastify'
import 'dotenv/config'

const servidor = Fastify();

servidor.post('/piadas', async (request, reply) => {
    
    const prompt = request.body.prompt;

    if (!prompt) {
        return reply.status(400).send({error: "Faltou o prompt!"})
    }

    const apiKey = process.env.groq_key;
    
    const url = 'https://api.groq.com/openai/v1/chat/completions';
    const options = {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + apiKey
        },
        body: JSON.stringify(
            {
            "model": "llama-3.3-70b-versatile",
            "messages": [{
                "role": "user",
                "content": 'Faça uma piada sobre: ' + prompt
            }]
            }
        )
    };

    const resposta = await fetch(url, options);
    const data = await resposta.json(); 

    reply.status(200).send({mensagem: data.choices[0].message.content});
});

servidor.listen({ port:3000 });