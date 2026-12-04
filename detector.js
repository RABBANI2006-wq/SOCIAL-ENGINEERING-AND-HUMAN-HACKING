// Rule-based detector for social engineering / phishing text
const rules=[
[/urgent|immediately|right away|within \d+ (hours?|minutes?)|act now|last warning/i,20,'Creates urgency'],
[/suspend|locked|deactivat|unusual (activity|sign-?in)|verify your (account|identity|details)/i,20,'Threatens account loss'],
[/password|passcode|\botp\b|one[- ]time|\bpin\b|card number|cvv|\bssn\b/i,25,'Asks for credentials or secrets'],
[/https?:\/\/(\d{1,3}\.){3}\d{1,3}|bit\.ly|tinyurl|t\.co\/|goo\.gl/i,25,'Suspicious or shortened link'],
[/https?:\/\/\S*(secure|verify|login|update)\S*\.(biz|co|xyz|top|info|net)\b/i,15,'Look-alike domain'],
[/\.(exe|scr|zip|js|vbs)\b|enable macros/i,20,'Risky attachment'],
[/gift ?cards?|wire transfer|bitcoin|crypto|payment details|bank details/i,20,'Asks for money or payment changes'],
[/dear (customer|user|employee|sir|madam)/i,10,'Generic greeting'],
[/don'?t tell|keep (this )?confidential|\bsecret\b/i,10,'Asks for secrecy'],
[/(i'?m|this is|from) (the )?(it|ceo|hr|support|bank)\b/i,10,'Claims authority']];
exports.analyze=text=>{
  const reasons=[];let score=0;
  for(const [re,w,why] of rules) if(re.test(text)){score+=w;reasons.push(why);}
  if(text.length>20&&text.replace(/[^A-Z]/g,'').length>text.length*.4){score+=10;reasons.push('Mostly capital letters');}
  score=Math.min(100,score);
  return{score,verdict:score>=60?'Phishing likely':score>=30?'Suspicious':'Looks safe',reasons};
};
