# Context 
App should help user progressing with improving their vocabulary, but not being stuck with only previously frequently failed words (leeches). In worst case scenario, user will fail all X words from the day 1, the following days, no new words would be added. Annoying app, that doesn't allow user to move forward even if it doesn't go smooth. Tho, complex words could be a frustration for someone, but a challenge to somebody else. Which leads us to a conclusion, that words per day, new words per day should be customizable

# Decision
Allow user to adjust amount words per day and minimum new words per day.
1. The sequence: repetition first, oldest first (dueAt <= now)
2. Budget => dailyLimit, which includes minNewPerDay new words per day
3. Default values dailyLimit = 10, minNewPerDay = 3, leeches => lapses > 4
4. Add a separate mode to train leeches only 

# Alternatives
- Stick to strict words per day for users (10). 10 sounds good - not much, not less. But I'm stick to thought "At least something is better then anything", what if other user has more time and desire? Why only 10, if they able to practice 20/30/40. Or other way around when they would rather choose 5 per day
- No min words per day. Nobody's perfect, we all make mistakes. It's not something bad, but when you have 20 annoying words, that kept coming everyday for the whole last week, that's doesn't sound like a very fun or productive way to learn

# Consequences
+ learning process is customizable and comfortable for each user
+ user stays involved
- leeches would take more time to learn
- some leeches could just never appear, unless there is a separate mode for it
- more settings -> more UI -> more edge cases