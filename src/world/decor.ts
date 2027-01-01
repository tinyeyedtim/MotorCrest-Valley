/** Every decoration Mabel can sell: what it is called, costs and says, how rare it is and how much room it takes. The shapes are in decor3d.ts. To add one: a line here, a shape there.
 *  id | name | price | how often (C common, U uncommon, R rare, B Barn Find) | size (1, 2 or 4 squares, W wall, T fits on a table, F flat on the floor) | what the shop says */
import * as T from 'three'; import type { Model } from '../kit/ink3d.ts'; import { ITEMS, THINGS } from './items.ts'; import { MODELS } from './decor3d.ts';
export type Rare = 'C' | 'U' | 'R' | 'B'; export type Size = '1' | '2' | '4' | 'W' | 'T' | 'F';
export interface Decor { /** The id in bags and on the ground. */ id: string; name: string; price: number; rare: Rare; size: Size; cat: string }
export const RARE: Record<Rare, string> = { C: 'Common', U: 'Uncommon', R: 'Rare', B: 'Barn Find' }, SIZE: Record<Size, string> = { 1: '1 square', 2: '2 squares', 4: '4 squares', W: 'Hangs on a wall', T: 'Fits on a table', F: 'Lies flat' };
export const DECOR: Record<string, Decor> = {}; export const CATS: { name: string; ids: string[] }[] = [];
const add = (cat: string, d: Decor) => { DECOR[d.id] = d; let c = CATS.find(c => c.name === cat); if (!c) CATS.push(c = { name: cat, ids: [] }); c.ids.push(d.id); };
const cat = (name: string, text: string) => { for (const l of text.trim().split('\n')) { const [k, n, p, r, s, line] = l.split('|'), id = 'd_' + k; let m: Model | null = null; const model = () => m ??= MODELS[k]().done(); add(name, { id, name: n, price: +p, rare: r as Rare, size: s as Size, cat: name }); ITEMS[id] = { name: n, kind: 'thing', sell: Math.max(1, Math.round(+p / 3)), buy: +p, line, model }; THINGS[id] = { name: n, model, solid: s === 'F' ? 0 : .6, flat: s === 'F' }; } };
cat('Chairs and stools', `folding|Folding chair|15|C|1|Folds up. Sometimes with you in it.
crateseat|Milk crate seat|10|C|1|The dairy would like it back.
kchair|Wooden kitchen chair|25|C|1|Four legs. We counted.
dinerstool|Diner stool|45|C|1|Spins. Do not spin after pie.
rollstool|Garage rolling stool|40|C|1|Rolls to wherever the ten millimetre socket went.
bucketseat|Overturned bucket with a cushion|12|C|1|Two uses. Pick one at a time.
barstool|Bar stool|50|C|1|Tall. Makes any drink look important.
tirechair|Tire armchair|95|U|1|Black, round, very comfortable. No longer legal on the road.
rocker|Porch rocking chair|110|U|1|Goes back and forth. Gets nowhere. Lovely.
bucket|Racing seat desk chair|280|U|1|For doing paperwork at 200 miles an hour.
director|Director's chair|90|U|1|Sit down and tell people they are doing it wrong.
papasan|Papasan chair|130|U|1|A bowl. For a person.
barber|Barber chair|420|R|1|Goes up. Goes down. Nobody here cuts hair.
eggchair|Hanging egg chair|480|R|1|Hang around.
spotter|Spotter's high chair|350|R|1|You can see the whole kitchen from here.
dentist|Dentist chair, no questions|600|R|1|You said no questions.
tractorstool|Tractor seat stool|220|R|1|Shaped by forty years of one man's opinion.
throne|Pit boss throne|6500|B|1|Sit here and be right about tires.`);
cat('Sofas and armchairs', `beanbag|Bean bag|40|C|1|You do not sit in it. You are absorbed.
twoseat|Plain two-seater|140|C|2|A sofa. It has done nothing wrong.
gransofa|Grandma's flower sofa|160|C|2|Every flower has seen something.
saggy|Saggy armchair|60|C|1|It has a shape now. The shape is not yours.
futon|Futon|150|C|2|A bed that is bad at being a sofa. Or the other way round.
recliner|Recliner|260|U|1|Lean back. Miss the whole race.
flagseat|Checkered flag loveseat|380|U|2|For two people who finish together.
corner|Corner sofa|520|U|4|Finally, a use for the corner.
velvet|Velvet armchair|300|U|1|Soft. Do not touch it with garage hands.
chester|Leather sofa with brass buttons|1400|R|2|For making serious phone calls.
tailgate|Tailgate sofa|1900|R|2|The rest of the truck is still looking for it.
bench65|Bench seat from a 1965 stock car|1600|R|2|No seat belts. That was the style.
massage|Massage chair that is too strong|2400|R|1|It found a muscle you were not using.
limo|Limousine sofa|7500|B|4|Seats eleven. You know four people.`);
cat('Tables and coffee tables', `cardtable|Folding card table|30|C|1|Holds cards, elbows and one grudge.
spool|Cable spool table|25|C|1|Held cable. Now holds coffee. A promotion.
side|Side table|35|C|1|Goes beside things.
smalltable|Small dining table|80|C|1|Seats four if nobody eats.
cratetable|Crate coffee table|45|C|1|Contents: one coffee table.
picnicin|Picnic table indoors|90|C|2|Ants not included.
tiretable|Tire and glass coffee table|190|U|1|The tire is retired. The glass is nervous.
farmtable|Farmhouse dining table|340|U|2|Long enough for a family and the argument.
rounddiner|Round diner table|180|U|1|No corners. Nowhere to hide.
booth|Diner booth|620|U|2|Order with your eyes. Wait forever.
bartable|Bar table|150|U|1|Stand here and pretend to know people.
surftable|Surfboard coffee table|320|R|2|Catches no waves. Catches cups.
enginetable|V8 engine coffee table|1800|R|1|Eight cylinders. Zero cup holders.
marbletable|Long marble table|2800|R|4|So long that the salt needs a pit stop.
mudtable|Conference table shaped like Mudlick|5200|B|4|The potholes are where you remember them.`);
cat('Kitchen', `counter|Kitchen counter|90|C|1|You put things on it. Then you lose them.
cornerc|Corner counter|100|C|1|Fits in the corner. That was the idea.
sink|Sink counter|140|C|1|For washing cups and one bearing.
drawers|Counter with drawers|110|C|1|Third drawer is for batteries and string.
wallcup|Wall cupboard|70|C|W|Cups live here now.
pantry|Pantry shelf|85|C|1|Mostly beans.
spices|Spice rack|30|C|W|Twelve spices. You use salt.
island|Kitchen island|420|U|2|Surrounded by floor.
bfbar|Breakfast bar|360|U|2|Breakfast, but higher up.
potrack|Pots on a rack|120|U|W|Decorative until somebody cooks.
butcher|Butcher block|240|U|1|Heavy. Honest. Slightly dented.
marblec|Marble counter|700|R|1|Cold and expensive, like Big Hank.
marblei|Marble island with sink|2200|R|2|The sink cost more than your first car.`);
cat('Appliances', `toaster|Toaster|25|C|T|Two settings: bread and charcoal.
microwave|Microwave|60|C|T|Beeps until you respect it.
kettle|Kettle|20|C|T|Announces tea to the whole valley.
hotplate|Hot plate|35|C|T|One plate is hot. Find out which.
washer|Washing machine|180|C|1|Gives back an odd number of socks.
dryer|Dryer|170|C|1|Where the other sock went.
vacuum|Vacuum cleaner|70|C|1|Loud. The dog has filed a complaint.
range|Red kitchen range|450|U|1|Bakes like it has a grudge.
vfridge|Pink fifties fridge|680|U|1|Pink. Keeps things cold and people cheerful.
mixer|Stand mixer|140|U|T|Beats eggs. Eggs have no lawyer.
dishw|Dishwasher|320|U|1|You still have to rinse. Nobody knows why.
soda|Soda machine|900|R|1|Takes your dollar. Thinks about it.
coffee|Espresso cart|1200|R|1|Smells like somebody else's good morning.
bigfridge|Double fridge with an ice maker|2600|R|2|Ice at the push of a button. You will never leave.
pizzaoven|Pizza oven|4200|B|2|Nine hundred degrees. Same as the garage.`);
cat('Desks, shelves and storage', `plankshelf|Plank and brick shelf|35|C|1|Built by a person who had bricks.
bookshelf|Bookshelf|90|C|1|For books you will read this winter. It is summer.
filing|Filing cabinet|60|C|1|Three drawers. All of them stuck.
coatrack|Coat rack|30|C|1|Holds one coat. It is always summer.
shoerack|Shoe rack|25|C|1|Muddy side down.
dresser|Wooden dresser|130|C|1|The top drawer is lying to you.
schooldesk|School desk|70|C|1|Somebody carved "PIE" in it. We respect that.
tooldresser|Tool chest dresser|390|U|1|Socks in one drawer, sockets in the other.
desk|Office desk with an old computer|460|U|2|The computer is older than the crew.
pegtools|Pegboard of tools|120|U|W|Everything has an outline. One outline is empty.
wardrobe|Wardrobe|280|U|1|No secret land inside. We checked.
locker|Locker from the pits|240|U|1|Smells like victory and feet.
rolltop|Roll-top desk|900|R|2|The top rolls down so nobody sees the bills.
cabinet|Trophy cabinet|1500|R|1|For trophies. Or for one very good sandwich.
secretdoor|Hidden bookcase door|3800|B|1|It is just a bookcase. Stop pushing it.`);
cat('Beds', `sleepbag|Sleeping bag|30|C|1|Warm on the inside. Lumpy on the outside.
cot|Camp cot|60|C|1|Built for sleep, by the army, so no.
single|Single bed|140|C|2|For one person and one dream about fuel.
bunk|Bunk bed|260|C|2|Top bunk goes to whoever qualified first.
hammock|Hammock on a stand|180|U|2|Getting in is the sport.
haybed|Hay bale bed|150|U|2|Itchy, but you will never be hungry. If you are a goat.
double|Double bed|420|U|4|Room for two, or one and a goose.
truckbed|Truck bed bed|1300|R|4|The rest of the truck left without it.
canopy|Four-poster bed|2100|R|4|Four posts. No fence. Very fancy.
carbed|Race car bed|2900|R|4|Zero to asleep in four seconds.
roundbed|Round bed that spins|6800|B|4|Eleven settings. All of them round.`);
cat('TV, music and electronics', `alarmradio|Alarm radio|20|C|T|Wakes you with the farm report.
fan|Fan|30|C|1|Moves the same warm air around.
record|Record player|110|C|T|Two songs. Both about trucks.
camera|Camera on a tripod|140|C|1|For filming laps and one goose.
crt|Old TV on a cabinet|160|U|1|Gets three channels. Two are weather.
tvstack|Stack of old TVs|300|U|1|One has the picture. One has the sound.
acoustic|Acoustic guitar on a stand|180|U|1|You know three chords. That is all of them.
electric|Electric guitar and amp|520|U|1|Goes to eleven. The valley goes to bed at ten.
piano|Upright piano|1100|R|2|Out of tune since the big parade.
drums|Drum kit|850|R|2|Neighbors are far away. That is why it works.
bigtv|Giant TV with speakers|2400|R|2|You can see every bolt. And the crew's lunch.
projector|Projector and screen|1900|R|2|The whole wall is a race now.
jukebox|Rainbow jukebox|3600|R|1|Pick a song. It picks a different one.
scanner|Police scanner|400|R|T|Mostly people asking whose goat that is.
broadcast|Broadcast booth desk|8000|B|4|Turn left, says the desk. Every lap.`);
cat('Computers and video games', `handheld|Handheld game|60|C|T|Four colors. All of them green.
console|Game console and two pads|180|C|T|Player two is the couch.
gamecorner|Beanbag and console corner|240|C|2|Homework is not possible here.
beigepc|Old beige computer|220|U|T|Has a turbo button. It does nothing. It feels great.
laptop|Laptop|350|U|T|Runs hot. So do we.
gamingpc|Glowing gaming computer|1300|U|2|Every key is a different color. None make you faster.
triple|Three-screen setup|2600|R|2|One screen for work. Two for tire prices.
arcade|"Turn Left 3000" racing cabinet|4200|R|2|Turns right too, but nobody has found out.
fighter|Two-player fighting cabinet|2800|R|1|Settle it here, not in the pits.
pinball|Pinball: Muffler Madness|3400|R|2|The ball always goes down the middle. Always.
claw|Claw machine|2200|R|1|It lets go. It always lets go.
simrig|Racing simulator with pedals|7800|B|2|Costs more than the real kart. Hurts less.
vrring|Virtual reality ring|9500|B|4|Walk into a wall in the future.`);
cat('Fun and leisure', `boardgames|Board game pile|25|C|T|One of them is missing the dice.
chess|Chess table|120|C|1|The horse moves in an L. Like Dingus.
darts|Dartboard|45|C|W|The wall around it has suffered.
easel|Easel and paints|90|C|1|Everything you paint looks like a car.
yoga|Yoga mat|20|C|F|For lying down and calling it exercise.
foosball|Table football|480|U|2|Eleven men each. No knees.
pingpong|Ping pong table|520|U|4|Bounce, bounce, look under the sofa.
popcorn|Popcorn cart|640|U|1|Smells like the good seats.
fishtank|Fish tank|380|U|2|They are not impressed with you.
telescope|Telescope|450|U|1|See the moon. See who is parking at Peg's.
slotcars|Slot car track table|1100|R|2|Small cars. Full-size arguments.
pool|Pool table|2600|R|2|Sink the eight early and call it strategy.
airhockey|Air hockey table|1900|R|2|Very loud for something with no engine.
homebar|Home bar|2300|R|2|Root beer only. The sign is strict.
bowling|One-lane bowling alley|14000|B|4|One lane. Bring your own gutter ball.`);
cat('Rugs and floors', `mat|Welcome mat|12|C|F|Says welcome. Mostly means wipe your feet.
ragrug|Round rag rug|30|C|F|Made of old shirts. One of them won.
striprug|Striped rug|45|C|F|Makes the room look fast.
bathmat|Bath mat|15|C|F|For one pair of wet feet.
grass|Fake grass|35|C|F|No mowing. No goat will touch it.
shag|Shag rug|90|C|F|You will lose a wrench in here.
oilrug|Oil stain rug|60|U|F|It is a rug. Please stop looking for the leak.
finishrug|Finish line rug|180|U|F|Cross it every morning. Raise your arms.
tirerug|Giant tire rug|220|U|F|Rolled out flat. Somehow.
trackrug|Race track play rug|160|U|F|No speed limit. Watch your knees.
persian|Persian rug|900|R|F|Older than the valley. Do not spill gravy.
cowrug|Cow print rug (Virgil must not know)|400|R|F|Virgil must not know.
flagrug|Racing flags rug|260|R|F|Six flags. You stand on the bad one.
winrug|Rug from the winner's circle, 1968|4800|B|F|Champagne stains included. That is why it costs this much.`);
cat('Lights', `desklamp|Desk lamp|25|C|T|Bends down to look at your bills.
candle|Candle|8|C|T|Smells like a tidy garage.
paperlamp|Paper lantern|20|C|1|Light with manners.
strings|String lights|40|C|W|Party lights. Party not included.
worklight|Work light on a stand|55|C|1|Bright. You can now see the mess.
conelamp|Traffic cone lamp|60|C|1|Do not park next to it.
torch|Torch lamp|70|U|1|Points at the ceiling. The ceiling is fine.
lavalamp|Lava lamp table|140|U|1|Watching it counts as a hobby.
neon|Neon race car|480|U|W|Hums. Glows. Never needs fuel.
opensign|Neon OPEN sign|320|U|W|Even when you are not.
stoplight|Traffic light|650|R|1|Red. Your sofa must stop.
headlights|Headlight wall lamps|380|R|W|High beams only.
disco|Disco ball|700|R|1|Everybody dances. Even the crew chief, one time.
xmastree|Drag strip start lights|2200|R|1|Green means go to bed.
lighthouse|Lighthouse lamp|5600|B|1|No ships yet. It is working.`);
cat('Clocks', `windup|Wind-up alarm clock|15|C|T|Rings at five. Who asked it to?
kclock|Kitchen clock|20|C|W|Lunch is always in ten minutes.
digital|Digital clock|30|C|T|Red numbers. Judging you at 3 a.m.
catclock|Cat clock with moving eyes|70|U|W|Its eyes follow the snacks.
hubclock|Tire and hubcap clock|130|U|W|Time to change it every fifty laps.
cuckoo|Cuckoo clock, a goose comes out|340|R|W|Every hour. A goose. No way to stop it.
lapclock|Race lap clock|600|R|W|Your breakfast took 1:23.0.
grandclock|Grandfather clock|1700|R|1|Bongs. Will not say why.
towerclock|Tower clock from old Main Street|7200|B|4|It was right twice a day. The town moved on.`);
cat('Fireplaces and heaters', `spaceheater|Space heater|40|C|1|It is summer. It is on.
radiator|Radiator|80|C|1|Clanks at night. Says hello.
barrelstove|Oil drum stove|320|U|1|Burned oil once. Now burns wood and time.
woodstove|Iron wood stove|560|U|1|Heavy enough to stay where you put it.
fireplace|Brick fireplace|1600|R|2|Hang one sock. See what happens.
stonefire|Stone fireplace|2200|R|2|Found all the stones on the property. You are welcome.
pipefire|Exhaust pipe fireplace|5400|B|2|Four pipes. The fire sounds like second gear.`);
cat('House plants', `cactus|Little cactus|15|C|T|Do not hug.
fern|Fern|25|C|1|Never asks for anything. Unlike the crew.
snakeplant|Snake plant|30|C|1|Stands up straight. Shames everybody.
spider|Spider plant|25|C|W|Has babies. Hang them somewhere.
herbs|Herb pots|20|C|T|Basil, parsley and one we do not discuss.
sunpot|Sunflower in a pot|30|C|1|Follows the sun. Bumps into the window.
monstera|Big leaf plant in a race pot|70|U|1|The leaf has holes. That is on purpose.
helmetcactus|Cactus in a helmet|160|U|1|Safety first, even for cactuses.
bonsai|Bonsai|280|U|T|Very old, very small, very expensive.
palm|Palm tree in a pot|190|U|1|The beach is four hundred miles away.
lemon|Lemon tree|240|U|1|When life gives you a tree.
plantwall|Plant wall|900|R|W|The wall is alive. In a good way.
maneater|Man-eating plant. It is plastic. Probably|3200|B|1|It moved. No it did not.`);
cat('Tire shop and garage furniture', `tirestack|Tire stack|20|C|1|Four of them. A complete set, if you do not look.
cones|Traffic cones|12|C|1|Closes one lane of your living room.
drum|Oil drum|25|C|1|Empty. Mostly.
creeper|Creeper board|40|C|F|Lie down, roll under, take a nap.
jerry|Jerry can|15|C|T|For gas. Or flowers. Never both.
tirecounter|Tire shop counter|420|U|2|Take a number. Any number. Seven.
tireshelf|Tire shelf|180|U|1|A library, if you like rubber.
pistonlamp|Piston lamp|140|U|T|Lights up on the power stroke.
compressor|Air compressor|230|U|1|Kicks on when it is quiet. Every time.
hubwall|Hub cap wall|280|U|W|All lost by somebody at the same pothole.
crankrack|Crankshaft coat rack|360|R|1|Eight throws. Eight coats.
winepipe|Exhaust pipe wine rack|420|R|W|A dry red. Notes of muffler.
jackshelf|Shelves on a jack|520|R|1|Pump the handle. Lower the books.
carbar|Car front bar counter|3900|R|2|Smile for the headlights.
liftable|Car lift as a coffee table|8800|B|4|Coffee going up.`);
cat('Racing memories', `pennant|Pennant|10|C|W|Go team. Any team.
program|Race program|12|C|T|Page nine is a ham advertisement.
photo|Finish line photo|25|C|W|Won by a nose. The nose was dented.
sparkframe|Used spark plug in a frame|30|C|W|It gave everything it had.
pitboard|Pit board|60|C|1|The crew says pit. Your sofa says stay.
flags|Flags in a tire|140|U|1|All of them. Even the bad one.
helmetshelf|Helmet shelf|320|U|W|Three helmets. None of them washed.
suitstand|Grandpa's race suit on a stand|650|U|1|It stood up on its own when we got there.
posters|Old racing posters|90|U|W|Admission: one dollar. Dignity: extra.
signedwheel|Signed steering wheel|480|R|W|Signed by somebody. We think it says Gary.
fender|Crashed fender with a story|560|R|W|Ask about the story. Do not ask twice.
hood|Hood from the 1968 number 7|1800|R|W|It flew off at Turn 3. It is home now.
gaspump|Old gas pump|2100|R|1|Eleven cents a gallon. It has not been told.
winbackdrop|Winner's circle backdrop|1500|R|4|Stand here. Look surprised.
bigcup|Giant winner's cup|5200|R|1|You could bathe in it. People have.
halfcar|Half a stock car on the wall|9800|B|W|The other half is on somebody else's wall.
grandengine|Grandpa's first engine, polished|12000|B|1|He never sold it. He said you would know why.`);
cat('Pictures and walls', `famphoto|Family photo|15|C|W|Everybody looks left. It is tradition.
mirror|Mirror|40|C|W|Shows a fast person.
curtains|Curtains|35|C|W|Close them. The goose is looking.
calendar|Calendar of tractors|10|C|W|Twelve months. Twelve tractors. No surprises.
cowart|Painting of a cow|80|U|W|Her name is Sheila. She was paid in hay.
valleymap|Valley map|90|U|W|You are here. So is the goat.
singfish|Mounted fish that sings|150|U|W|It knows one song. It is the worst one.
hankart|Oil painting of Big Hank|400|R|W|His eyes follow your wallet.
stained|Stained glass race car|1200|R|W|Sunday light at 200 miles an hour.
brickwall|Wall panels, brick|180|U|W|Bricks, but flat.
checkwall|Wall panels, checkered|200|U|W|Every day is the last lap.
monaleaker|The Mona Leaker|15000|B|W|She knows where the leak is.`);
cat('Sports, bikes and boards', `football|Football|10|C|1|Not round. Nobody can explain it.
basketball|Basketball|10|C|1|Round. The better idea.
baseball|Baseball bat and glove|25|C|1|The glove knows what it did.
skates|Roller skates|40|C|1|Eight wheels and no brakes.
jumprope|Jump rope|8|C|1|Skipping is allowed.
scooter|Scooter|60|C|1|Your shin will find it.
dumbbells|Dumbbells|50|C|1|They hold the door open very well.
bmx|BMX bike|280|U|1|One gear. All attitude.
skaterack|Skateboard rack|240|U|1|Four boards. Zero landings.
hoop|Basketball hoop|320|U|1|Too high. It was always too high.
mtb|Mountain bike|420|U|1|Has twenty-one gears. Uses two.
surfboard|Surfboard|260|U|1|Nearest wave: far.
punchbag|Punching bag|180|U|1|Has a name drawn on it. It rhymes with Bank.
golfbag|Golf bag|300|U|1|Fourteen clubs to miss with.
quarterpipe|Quarter pipe|950|R|4|What goes up is a different question.
treadmill|Treadmill|1100|R|2|A road that goes nowhere. We know one like it.
unicycle|Unicycle|350|R|1|Half price, half bike.
minibike|Mini bike|2400|R|1|Your knees will be next to your ears.
tandem|Tandem bike for two enemies|1300|R|2|One steers. One complains.
kart58|Go-kart from 1958|11000|B|2|No brakes in 1958. No brakes now.`);
cat('Garden furniture', `plastic|Plastic chair|12|C|1|White until Tuesday.
gbench|Garden bench|60|C|1|Two people and one bird.
cooler|Cooler|30|C|1|Keeps drinks cold and lunch warm-ish.
lounger|Folding lounger|70|C|2|It folds when you least expect it.
picnic|Picnic table|120|C|2|The ants already know.
posthammock|Hammock between posts|150|C|2|Two posts and a good reason.
grill|Kettle grill|220|U|1|Everybody has an opinion on your flames.
parasol|Table with a parasol|260|U|2|Shade, at an angle that is never right.
porchswing|Porch swing|380|U|2|Creaks. It is supposed to.
firepit|Fire pit|290|U|1|Marshmallows. Tall stories.
tikibar|Tiki bar|1400|R|2|The straw roof keeps out nothing.
trainsmoker|Smoker shaped like a train|2600|R|2|Choo. Ribs at six.
outkitchen|Outdoor kitchen|3800|R|4|A kitchen that gets rained on. It never rains.
hottub|Hot tub|6400|R|4|Holds six. Nobody makes eye contact.
gazebo|Gazebo|8500|R|4|For weddings, bands and one nap.
swimpool|Swimming pool|24000|B|4|Costs more than a race car. Holds fewer.`);
cat('Yard and lawn', `hose|Garden hose|15|C|1|Forty feet. Reaches thirty-nine.
flowerbarrow|Wheelbarrow of flowers|45|C|1|Retired from dirt. Still hangs around it.
mailbox|Mailbox|30|C|1|Bills, seed ads and one letter from a goose.
wcan|Watering can|12|C|1|Tips over just before you need it.
flamingo|Plastic flamingo|25|C|1|Stands on one leg. Shows off.
hedge|Hedge|20|C|1|A wall that needs a haircut.
rosearch|Rose arch|180|U|1|Walk under it like you won.
gnome|Racing gnome with a flag|90|U|1|Waves everybody through. Terrible at it.
pushmower|Push mower|140|U|1|Starts on pull number forty.
spinner|Wind spinner|110|U|1|Tells you there is wind. In case you were busy.
trampoline|Trampoline|460|U|4|Adults: one minute. Then your back.
tireswing|Tire swing|340|U|2|Out of the race. Still going around.
doghouse|Dog house|160|U|1|No dog. For now.
koi|Koi pond|1300|R|4|They race when you are not looking.
mower|Ride-on racing mower|2800|R|2|First to the hedge wins.
hotrodbed|Hot rod flower bed|1900|R|2|Fastest petunias in the county.
topiary|Topiary race car|2400|R|2|Needs a trim every pit stop.
fountain|Fountain with a golden race car|9500|B|4|The water goes up. The car stays gold. The bank calls.
chicken|Giant fiberglass chicken|18000|B|4|Seen from space. Heard about from farther.`);
cat('Trash cans and little things', `paperbin|Paper bin|8|C|1|Miss it from anywhere in the room.
metalcan|Metal trash can|18|C|1|Raccoons call it a restaurant.
recycle|Recycling bins|25|C|1|Paper, glass, and mistakes.
umbrellas|Umbrella stand|20|C|1|It never rains. Be ready.
laundry|Laundry basket|12|C|1|It fills itself. We watched.
boxes|Stack of boxes|10|C|1|Moved in two years ago. Still not opened.
drumtrash|Race drum trash can|60|U|1|Two hundred miles an hour of banana peel.
hydrant|Fire hydrant|240|U|1|Do not park here. Not even inside.
phonebooth|Phone booth|1600|R|1|Still smells like 1974.
meter|Parking meter|280|R|1|Your sofa has nine minutes left.
armor|Suit of armor with a racing helmet|4600|B|1|Protects against dragons and turn four.`);

// ---- how they stand ----
/** A few big shapes are made a little smaller, so they stay on their squares. */ const FIT: Record<string, number> = { carbed: .85, roundbed: .97, bigtv: .92, simrig: .85, bmx: .9, mtb: .93, hottub: .93, chicken: .95, recliner: .95, tailgate: .95, pool: .97, popcorn: .95, foosball: .94, booth: .98 };
/** Tables you can put something small on, and how high they are. */ const TOPS: Record<string, number> = { cardtable: .92, spool: .76, side: .83, smalltable: .91, cratetable: .59, picnicin: .9, rounddiner: .95, bartable: 1.23, surftable: .64, marbletable: .96, mudtable: .97, cornerc: 1.05, drawers: 1.05, island: 1.03, bfbar: 1.05, marblec: 1.08, washer: 1.22, dishw: 1.105, plankshelf: .94, filing: 1.32, dresser: 1.29, schooldesk: .93, carbar: 1.17, liftable: .79 };
/** You walk under these. */ export const UNDER = new Set(['d_rosearch']);
export const fit = (id: string) => FIT[id.slice(2)] ?? 1, topOf = (id?: string) => id ? TOPS[id.slice(2)] ?? 0 : 0, isFlat = (id: string) => id === 'rug' || DECOR[id]?.size === 'F';
export interface Dims { /** Half as wide and half as deep, from the middle. */ w: number; d: number; y0: number; y1: number; z0: number }
const sizes = new Map<string, Dims>(); export function dims(id: string): Dims { let q = sizes.get(id); if (!q) { const g = THINGS[id].model!().solid; g.computeBoundingBox(); const b = g.boundingBox!, s = fit(id); sizes.set(id, q = { w: Math.max(-b.min.x, b.max.x) * s, d: Math.max(-b.min.z, b.max.z) * s, y0: b.min.y * s, y1: b.max.y * s, z0: b.min.z * s }); } return q; }
/** How many squares it covers, across and deep, after `r` quarter turns. Beds and cabinets you sit in are long the other way. */
export function span(id: string, r = 0): [number, number] { const z = DECOR[id]?.size; if (z === '4') return [2, 2]; if (z !== '2') return [1, 1]; const q = dims(id); return (q.d > q.w * 1.15) !== (r % 2 === 1) ? [1, 2] : [2, 1]; }

// ---- the shop ----
/** The first ten. They come round like the common ones. */ export const FIRST = ['chair', 'flowers', 'boom', 'planter', 'lamp', 'duck', 'bench', 'rug', 'sofa', 'fridge'];
CATS.push({ name: 'The first ten', ids: FIRST });
export const ALL = [...Object.keys(DECOR), ...FIRST]; export const isDecor = (id: string) => !!DECOR[id] || FIRST.includes(id), rareOf = (id: string): Rare => DECOR[id]?.rare ?? 'C', sizeOf = (id: string): Size => DECOR[id]?.size ?? (id === 'rug' ? 'F' : '1');
/** Always the same shuffle, so everything comes round before anything comes back. */ const mix = (r: Rare) => { const l = ALL.filter(i => rareOf(i) === r); let s = 11 + r.charCodeAt(0); for (let i = l.length - 1; i > 0; i--) { s = s * 48271 % 2147483647; const j = s % (i + 1); [l[i], l[j]] = [l[j], l[i]]; } return l; };
const TURN: [Rare, number, string[]][] = [['C', 4, mix('C')], ['U', 3, mix('U')], ['R', 2, mix('R')]], BARN = mix('B');
/** Every fourth day somebody opens an old barn. */ export const barnDay = (day: number) => day % 4 === 0;
/** What Mabel puts out today: four common things, three uncommon, two rare, and now and then a Barn Find. */
export const onShow = (day: number) => [...TURN.flatMap(([, n, l]) => Array.from({ length: n }, (_, i) => l[((day - 1) * n + i) % l.length])), ...(barnDay(day) ? [BARN[(day / 4 - 1) % BARN.length]] : [])];
void T;
