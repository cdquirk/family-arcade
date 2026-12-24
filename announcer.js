/* Everything the Saturday Night Dirt announcer can say. Each line has a recording in audio/announcer/, named by lineId(text).
   Change or add a line and it needs a new recording, or she will skip it. */
(function(root){
const FAMLINE={
 Cindy:['Cindy is driving like the dogs are waiting at home.','Cindy built this whole arcade, and now she wants the trophy.','Jake, Lucy and Ziva are howling for Cindy tonight.','Cindy says bless your heart to every car she passes.','Cindy brought treats for the whole pit crew. The four-legged half, anyway.'],
 Steve:['Steve knows every inch of this clay.','Steve has been on this fence before. Many times.','That is a man who has shaken down a sprint car or two.','If it races, Steve watches it. Tonight, he is in it.','Steve left the silver Porsche at home. Smart man.','Steve would rather be racing than mowing, and it shows.'],
 Pam:['Pam is singing in the cockpit, and it is working.','Pam is hitting the high notes and the high line.','At last! Pam has found the fast groove.','Pam rings those handbells, and now she is ringing up laps.','Pam would like you off her flower bed and out of her lane.','The music teacher is giving lessons out there tonight.'],
 Paul:['Paul is awake and hungry for the lead.','Paul brought snacks. Of course Paul brought snacks.','Somebody check on Paul. Is he napping in turn three?','The Georgia Tech engineer has this banking all figured out.','Paul has a seven letter word for that move. Awesome.'],
 Shannon:['Shannon is reading this track like a good book.','Shannon is ringing that handbell all the way down the straight.','Shannon solved turn three like a word puzzle.','Go Dawgs! Shannon has some bite tonight.','Shannon learned her manners in Germany and her speed on the autobahn.'],
 Katie:['Katie has trained for this. Leg day pays off.','Katie is belting it out in there. Listen to her go!','Katie learned to drive on the left in London. We turn left here too!','Katie would paint this whole track orange if we let her.','Katie skipped the baking to come racing. We forgive her.'],
 Patrick:['Patrick is running this race like a business plan.','The Auburn man is on the move!','War Eagle! Patrick has his foot in it.','Patrick has put in the hours on the video games, and it shows.','Patrick means business tonight, folks.'],
 Parker:['Parker is marching up through the field.','Parker is keeping time like a marching band drummer.','Senior year, and Parker is already at the head of the class.','Skipper has his nose on the glass, watching Parker go.','What a sweetheart. Until the green flag drops.'],
 Theo:['Theo is building this pass one brick at a time.','Theo is sliding that car around turn four like a trombone.','Theo is touring colleges and lapping traffic.','Roxy is small, but she is barking loud for Theo.','If a piece falls off that car, Theo can snap it right back on.'],
 Evelyn:['Evelyn is drawing a perfect line through the turns.','Evelyn is the youngest in the field and the fiercest.','That is some Warrior Cat driving from Evelyn!','Evelyn has more color on that car than a box of Kandi beads.','Evelyn plays a big horn, and she is using it.'],
 Gil:['Gil is crunching the numbers. The numbers say pass.','Gil is blowing his trumpet as he comes off turn two.','Roll Tide! Gil is rolling right along.','Gil is studying for his accounting exam between turns.','Gil has that engine tuned like a guitar.']};
/* family in the grandstand: never about whoever is driving */
const STANDS=[['Steve','Steve is in the grandstand, telling everybody how he would have done it.'],['Paul','Paul is in the top row with a hot dog in each hand.'],['Pam','Pam sang the national anthem tonight. Not a dry eye in the pits.'],['Cindy','Cindy is in the pits, handing out dog treats.'],['Evelyn','Evelyn is up in the stands, sketching the whole field.'],['Theo','Theo is building a grandstand out of Legos, and it has better seats.'],['Shannon','Shannon brought a book to the races. She has not turned a page.'],['Katie','Katie is doing lunges on the bleachers.'],['Gil','Gil played the call to the post, and it was a beauty.'],['Parker','Parker has the whole band playing in the bleachers.'],['Patrick','Patrick is selling T-shirts by the gate. Business is good.']];
const TRACK=['Roostertail is throwing dirt in everybody\'s face.','Bubba\'s crew chief is chewing his hat.','The cushion is building up high. Watch it.','Junior thinks he owns this place. He doesn\'t.','Lefty never turns right. Not once.','Clay is living up to his name tonight.','The concession stand just ran out of funnel cakes.','You can taste the dirt from row ten, folks.','Dusty has not washed that car since the Fourth of July.','That clay is getting slick and shiny down in turn two.','Smell that? That is race fuel and fried onions.','If you brought a white shirt tonight, it is brown now.','Roostertail\'s mama is in the front row, and she is not quiet.','Bubba built that engine in a barn, and the chickens helped.','There is a dog asleep in the infield, and he is not moving for anybody.','Lost and found has one boot. Just the one.','Junior is waving at the crowd. Junior should be steering.','The fence crew is on overtime, bless their hearts.','Lefty and Clay have not spoken since the potluck.','The moon is up, the lights are on, and this place is hopping!'];

const RIVALS=['Dusty','Clay','Bubba','Junior','Roostertail','Lefty'],ORD=['','first','second','third','fourth','fifth','sixth','seventh'];
const WELCOME='Welcome to Quirk County Speedway!';
const notSteve=(n,a)=>n==='Steve'?a.filter(x=>!/Steve/.test(x)):a;
/* slingshot calls: no names, so every driver hears them. She works through the whole list before repeating one. */
const SLING=[
"Slingshot! Hold on to your funnel cake!",
"There goes the slingshot! Somebody check the speed limit!",
"Zoom! That was faster than a dog at dinnertime!",
"Ready, aim, slingshot! What a move!",
"Slingshot! Somebody hold my purse!",
"Did you see that? Do it again!",
"Faster than gossip at a church potluck!",
"That pass was slicker than butter on a biscuit!",
"Whoo! That one blew my hat off!",
"Now that is how you use a slingshot!",
"See you later, alligator! Slingshot!",
"Bless his heart, he never had a chance!",
"Out of the draft and gone! Beautiful!",
"Like a rocket with mud flaps!",
"Slingshot! They felt that breeze in the top row!",
"Somebody lit the fuse on that one!",
"That car just got shot out of a cannon!",
"Quicker than a cat out of a bathtub!",
"Hot dog! What a slingshot!",
"Wave goodbye, boys! Slingshot coming through!",
"That was smoother than sweet tea in July!",
"Gone! Like the last biscuit at breakfast!",
"Well, butter my biscuit! Look at that car go!",
"Hang on to your hats! Slingshot!"
],
WAIT=[
"Easy there! The slingshot needs a second.",
"Not yet! Let that slingshot catch its breath.",
"Hold your horses. It is still winding up.",
"Patience, driver. Good things come to those who wait.",
"The slingshot is reloading. Keep it off the fence.",
"Almost ready. Do not wear out that button!",
"Give it a second. Even race cars need a rest."
],
CLOSER=[
"Nobody to sling around yet. Go catch somebody!",
"Get closer! You need a bumper to follow.",
"Find a car, get behind it, and wait for the glow.",
"No glow, no go! Tuck in behind somebody.",
"You need a car in front of you for that one.",
"Sneak up behind somebody first. Then let it rip.",
"That button works better with somebody to pass."
];
const L={
 green:n=>['Green flag! Here they come!','And they are off at Quirk County!','Green, green, green! '+n+' gets a good jump.'],
 white:n=>['White flag! One lap to go for '+n+'!','White flag! This is it, '+n+'. One lap to go.'],
 win:n=>n==='Steve'?['Checkered flag! Steve wins it! Look out, NASCAR!','Checkered flag! Steve wins it! Victory lane is all his tonight!']:(['Checkered flag! '+n+' wins it! Somebody call Steve!','Checkered flag! '+n+' wins it at Quirk County! What a run!']),
 end:(n,pl)=>['Checkered flag! '+n+' brings it home '+ORD[pl]+'.'],
 lead:n=>['And '+n+' takes the lead!','First place! The crowd is on its feet!'],
 up:(n,pl)=>['Up to '+ORD[pl]+'! Nice move.','Gained a spot! Running '+ORD[pl]+' now.','That is a pass! '+n+' is on the move.'],
 down:pl=>['Lost a spot there. Back to '+ORD[pl]+'.','Somebody got by. Get back on that bumper!'],
 fence:n=>notSteve(n,['Into the fence! Steve felt that one from the grandstand.','Fence check! Still in one piece.','The fence wins that round.','That is going to leave a mark. On the fence and the car.']),
 fast:()=>['Fast lap! That is the best one yet.'],
 beat:()=>["Fast lap! That beats today's time to beat!"],
 sling:(n,r)=>['Slingshot! Around '+r+' like he is parked!','Whoosh! '+n+' slings right on by!','Look at that slingshot! '+r+' never saw it coming.',...SLING],
 recharge:()=>['Slingshot is recharging. Hang tight.',...WAIT],tuck:()=>['Tuck in right behind a car until the button glows.',...CLOSER],
 leading:(n,r)=>[n+' has clean air and a clear track.','Everybody is chasing '+n+' tonight!',r+' is on the hunt for that lead.'],
 chasing:(n,r)=>[r+' has the lead, but the night is young.',r+' is out front. Go get him!',n+' wants that lead, and '+n+' wants it bad.'],
 back:n=>['Plenty of cars to pass, and '+n+' is just getting warmed up.'],
 clean:n=>notSteve(n,['Not a scratch on that car. Steve is impressed.']).concat(['Not one fence hit for '+n+'. Smooth as butter.']),
 fences:n=>[n+' and that fence are getting real close.'],
 bumper:r=>['Right on the bumper of '+r+'. Slingshot is lit!']
};
function color(n){return {fam:FAMLINE[n]||[],stands:STANDS.filter(s=>s[0]!==n).map(s=>s[1]),track:TRACK}}
/* every line a given driver could hear, race calls first */
function linesFor(n){const o=[WELCOME,...L.green(n),...L.white(n),...L.win(n),...L.lead(n),...L.fence(n),...L.fast(),...L.beat(),...SLING,...WAIT,...CLOSER];
 for(let p=2;p<8;p++)o.push(...L.end(n,p),...L.up(n,p),...L.down(p));
 const c=color(n);o.push(...c.fam);
 RIVALS.forEach(r=>o.push(...L.sling(n,r),...L.leading(n,r),...L.chasing(n,r),...L.bumper(r)));
 o.push(...L.back(n),...L.clean(n),...L.fences(n),...L.recharge(),...L.tuck(),...c.track,...c.stands);return [...new Set(o)]}
function lineId(t){let h=0x811c9dc5,g=5381;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);h=Math.imul(h^c,16777619)>>>0;g=(Math.imul(g,33)+c)>>>0}return h.toString(36)+g.toString(36)}
root.ANN={L,color,linesFor,lineId,WELCOME,DRIVERS:Object.keys(FAMLINE)};
})(typeof window!=='undefined'?window:globalThis);
