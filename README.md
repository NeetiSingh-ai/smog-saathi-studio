Smog Saathi: Urban Air Quality Assistant
Challenge 6 (PromptWars). Built with Google AI Studio and Gemini.
Chosen vertical
Families and communities in smoggy Indian cities in winter, including households with children, elderly people, or someone with a lung or heart condition.
Approach and logic
A deterministic rules engine maps the US AQI band (Good to Hazardous) and the household profile (children, elderly, respiratory condition, pregnancy, commute, cooking fuel, heating, purifier, outdoor work) to a ranked plan. Sensitive households are treated one level more cautiously once the air is not good. Gemini then writes a short English or Hindi summary and answers follow-up questions using only the plan.
How it works
Choose a city for live AQI (Open-Meteo) or type an AQI from 0 to 500.
Enter household and lifestyle details.
Get a plan in three groups: low-exposure daily routine, indoor air hacks, and sustainable alternatives. Every step shows why it helps and its direct impact.
Ask a follow-up question grounded in the plan.
Assumptions
AQI uses the US scale from Open-Meteo. City readings are regional, not street-level.
Guidance is general, not medical advice.
Direct impacts are explained as mechanisms, without exact reduction figures.
