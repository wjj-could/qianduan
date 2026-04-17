const icons = Object.keys(require('lucide-react'));
const social = ['twitter', 'facebook', 'instagram', 'linkedin', 'youtube', 'tiktok', 'reddit', 'discord', 'twitch', 'github'];
social.forEach(s => { 
  const matches = icons.filter(i => i.toLowerCase().includes(s)); 
  if(matches.length > 0) {
    console.log(s + ': ' + matches.join(', '));
  }
});
