/** Everyone in the valley: how they look and what they say. Also every choice in the character maker. */
import { patch, type Job, type Look, type Tool } from '../kit/folk.ts'; import type { Me } from './save.ts';

// ---- you ----
export const HEADS: [string, string][] = [['ace', 'Quiff'], ['otis', 'Headphones'], ['pip', 'Ball cap'], ['lou', 'Headband'], ['gus', 'Goatee'], ['earl', 'Trucker cap'], ['hank', 'Beanie, beard'], ['vern', 'Sideburns'], ['stan', 'Cowboy hat'], ['chief', 'Shades'], ['juno', 'Bandana'], ['mei', 'Goggles'], ['rosa', 'Headset'], ['dot', 'Bubble gum']];
export const BODIES: [string, string][] = [['pip', 'Overalls'], ['ace', 'Race suit'], ['rosa', 'Slim race suit'], ['tank', 'Big race suit'], ['lou', 'Extra big suit'], ['earl', 'Mechanic'], ['juno', 'Neckerchief'], ['chief', 'Crew chief'], ['fanE', 'Tee, short'], ['fanC', 'Tee and shorts'], ['fanB', 'Tee and pants'], ['fanA', 'Tank top']];
export const LIDS: [string, string][] = [['lidA', 'Lid one'], ['lidB', 'Lid two'], ['lidC', 'Lid three']];
export const SKINS = ['#ffd3ac', '#f7cfae', '#f1c096', '#e0a070', '#c98556', '#a86b3e', '#8d5a38', '#7a4a2c'];
export const HAIRS = ['#1a1210', '#2a1c14', '#5a3a22', '#8a3f1c', '#b5431f', '#d9a441', '#c9ccd4', '#fffdf4', '#ff5fa8', '#1b6fe0', '#8b4be0', '#2fae5a'];
export const PAINTS = ['#1f8f86', '#d7263d', '#ff7a1a', '#ffd12b', '#2fae5a', '#19b5fe', '#1b6fe0', '#8b4be0', '#ff5fa8', '#fffdf4', '#8d94a3', '#22242f'];
export const PANTS = ['#2b3550', '#2f5fa8', '#3b4152', '#5a4632', '#c9b48a', '#6a7f3a', '#d7263d', '#fffdf4'];
export const NAMES = ['Skip', 'Dusty', 'Rusty', 'Birdie', 'Ziggy', 'Clutch', 'Pepper', 'Cricket', 'Moss', 'Turbo', 'Biscuit', 'Lucky', 'Scout', 'Dizzy', 'Radar', 'Peaches'];
const any = <T,>(l: readonly T[]) => l[Math.floor(Math.random() * l.length)];
export const DEFAULT: Me = { name: 'Skip', head: 'ace', body: 'pip', skin: '#e0a070', hair: '#5a3a22', main: '#1f8f86', trim: '#ffd12b', pants: '#2b3550', lid: 'lidA', lidA: '#1f8f86', lidB: '#ffd12b' };
export const surprise = (): Me => { const main = any(PAINTS), trim = any(PAINTS.filter(c => c !== main)); return { name: any(NAMES), head: any(HEADS)[0], body: any(BODIES)[0], skin: any(SKINS), hair: any(HAIRS.slice(0, 8)), main, trim, pants: any(PANTS), lid: any(LIDS)[0], lidA: main, lidB: trim }; };
const dark = (h: string, k = .74) => '#' + [1, 3, 5].map((i, q) => Math.round(Math.min(255, parseInt(h.slice(i, i + 2), 16) * (q ? k * .9 : k + .08))).toString(16).padStart(2, '0')).join('');
export function myLook(m: Me, helmet = false): Look { patch(m.name); return { body: m.body, head: helmet ? m.lid : m.head, seed: 7, tall: 1, name: 15, pal: { A: m.main, B: m.trim, S: m.skin, D: dark(m.skin), R: '#ff8f7a', H: m.hair, P: m.pants, G: '#2f3341' }, ...(helmet ? { hat: { A: m.lidB, B: m.lidA } } : {}) }; }

// ---- the town ----
export interface Person { name: string; color: string; look: Look; /** One entry for each chat, in order. The last ones keep going round. NAME becomes the player's name. */ says: string[][]; /** Something they hand you the first time: item and how many. */ gift?: [string, number] }
/** Shirt, head, colors: a quick way to dress somebody. */ export const L = (body: string, head: string, A: string, B: string, S: string, H: string, P: string, name = 14, seed = 9): Look => ({ body, head, seed, tall: 1, name, pal: { A, B, S, D: dark(S), R: '#ff8f7a', H, P, G: '#2f3341' } });
export const TOWN = {
  grandma: { name: 'Grandma', color: '#8b4be0', gift: ['turnipSeed', 10], look: L('fanC', 'dot', '#b99af0', '#fffdf4', '#f1c096', '#e8e4da', '#5a6377', 5), says: [
    ['There you are, NAME! Welcome home. The garage is yours, the field is yours, and so is the smell in the garage.', 'Your grandpa left you his old dirt kart. Main Street is down the road to the right. Go on and say hello.', 'And take these turnip seeds. Push them in the dirt, add water, and act surprised in three days.'],
    ['See all that mess across the road? We call it the Back Forty. Clear it, fence it, plant it. It is yours, NAME.', 'Your grandpa\'s farm tools rusted away, all but the crowbar. Make your own. Pick up loose sticks and stones, take the old car parts apart with his crowbar or an axe, then use the workbench in the garage.'],
    ['Scrap metal makes nails. Wood and nails make nearly everything else. Try the workbench in the garage.'],
    ['The field likes turnips and tomatoes. The soil is so good I once grew a turnip by dropping a sandwich.'],
    ['Your grandpa won four races and lost two eyebrows. Best years of my life.'],
    ['Eat something, NAME. You look like a wiper blade.']] },
  darlene: { name: 'Darlene Turnipseed', color: '#ff5fa8', look: L('fanC', 'dot', '#ff5fa8', '#fffdf4', '#8d5a38', '#8d94a3', '#5a6377', 5), says: [
    ['You must be NAME. I run Knuckle Buster Tools. If it is bent, I sell the thing that bent it.'],
    ['My sedan makes a noise like a goose. An angry one. Look in your garage, NAME. People leave cars there.'],
    ['There is a box of kart wheels in my back room. We will talk.']] },
  otis: { name: 'Otis Ledbetterson', color: '#6a7f3a', look: L('earl', 'vern', '#6a7f3a', '#c9b48a', '#f1c096', '#e8e4da', '#5a4632', 9), says: [
    ['Otis. I fixed cars with your grandpa. He held the flashlight wrong for thirty years.'],
    ['A car talks to you, NAME. Mostly it says "ow".'],
    ['Righty tighty, lefty loosey, sideways means run.']] },
  raylene: { name: 'Raylene', color: '#2f5fa8', look: L('juno', 'juno', '#2f5fa8', '#d7263d', '#ffd3ac', '#b5431f', '#2b3550', 3), says: [
    ['Raylene. I buy what you grow. Turnips, tomatoes, anything that sits still.'],
    ['I pay a fair price every day. The order board at your place pays better, if you can stand waiting.'],
    ['Corn? Later, NAME. Corn is for people who have finished with turnips.']] },
  virgil: { name: 'Virgil', color: '#8a5228', look: L('lou', 'stan', '#8a5228', '#d9c49a', '#a86b3e', '#2a1c14', '#3b4152', 13), says: [
    ['Howdy. My cow is up at your place. She likes the view.'],
    ['My cow got out again. If she asks, you never saw me.'],
    ['Fish are biting at your pond, NAME. One bit me.']] },
  josie: { name: 'Josie', color: '#8b4be0', look: L('rosa', 'mei', '#8b4be0', '#ffd12b', '#f7cfae', '#1a1210', '#2b3550', 12), says: [
    ['Welcome to Box Box Pizza! I am Josie. I deliver in under two laps.'],
    ['Get yourself a car that can slide, NAME, and I might have work for you.'],
    ['The secret is the sauce. The other secret is that we lost the recipe.']] },
  hank: { name: 'Big Hank', color: '#d7263d', look: L('tank', 'hank', '#d7263d', '#22242f', '#f1c096', '#8a3f1c', '#22242f', 6), says: [
    ['Big Hank. Kart champion of Mudlick, eleven years running. Nobody else entered for nine of them.'],
    ['You got a kart yet, NAME? No? Then this is a short talk.'],
    ['I do not brake. Braking is a rumor.']] },
  bastien: { name: 'Bastien', color: '#1b6fe0', look: { ...L('fanE', 'otis', '#fffdf4', '#1b6fe0', '#7a4a2c', '#1a1210', '#2f5fa8', 9), tall: 1.14 }, says: [
    ['Bonjour! Left Lane Coffee. I am Bastien. One day I race formula cars. Today I foam milk.'],
    ['This coffee is so strong it passed its own driving test.'],
    ['Smooth hands, NAME. In the corner and in the cappuccino.']] },
  mabel: { name: 'Mabel Haggle', color: '#ff7a1a', look: L('juno', 'mei', '#ff7a1a', '#19b5fe', '#a86b3e', '#c9ccd4', '#5a4632', 11), says: [
    ['Good Enough Goods! I am Mabel. Three things on the floor every day. Tomorrow, three different things.'],
    ['Everything here was somebody\'s favorite once. Then they moved.'],
    ['Bigger bags are behind the counter, NAME. Pockets are for amateurs.']] },
  peg: { name: 'Peg', color: '#d7263d', look: L('fanB', 'rosa', '#d7263d', '#fffdf4', '#c98556', '#5a3a22', '#3b4152', 8), says: [
    ['Sit anywhere, hon. I am Peg. The spoon is greasy, the fries are honest.'],
    ['Race day special: eggs, scrambled at the last corner.'],
    ['Tips are welcome. Racing tips too, NAME.']] },
  kid: { name: 'Pocket', color: '#19b5fe', look: { ...L('fanE', 'pip', '#19b5fe', '#ffd12b', '#e0a070', '#2a1c14', '#2f5fa8', 7), tall: .86 }, says: [
    ['Are you NAME? Are you a race driver? Can you drive with no hands? Can you drive with no car?'],
    ['I am faster than the bus. The bus is parked. Still counts.']] },
  tourist: { name: 'Lost Tourist', color: '#ff7a1a', look: L('fanA', 'gus', '#ff7a1a', '#fffdf4', '#f7cfae', '#c9ccd4', '#c9b48a', 13), says: [
    ['We came for a quiet valley. There was a race. We have stayed three weeks.'],
    ['Is that engine noise normal here? Yes? Every day? Lovely.']] },
  // ---- the bigger town ----
  bob: { name: 'Big Bob', color: '#ff7a1a', look: { ...L('tank', 'gus', '#ff7a1a', '#22242f', '#ffd3ac', '#b5431f', '#22242f', 6), tall: 1.1 }, says: [
    ['Big Bob. Big Hank is my friend. This is my truck. Do not breathe on the truck.'],
    ['You drive that little kart, NAME? Cute. My lunchbox is faster.'],
    ['Win the Mudslinger Nationals and I might race you for this truck. MIGHT. That is a strong word.'],
    ['Nobody has ever taken this truck off me. Two people tried. One was the bank.']] },
  dingus: { name: 'Dingus McFarmland', color: '#2fae5a', look: L('pip', 'earl', '#2fae5a', '#ffd12b', '#f1c096', '#8a3f1c', '#2f5fa8', 14), says: [
    ['Dingus McFarmland! Welcome to the Eagle Factory Farm and Race Track. No, we do not make eagles. People ask daily.'],
    ['The kart track is open from eight to eight. Go and see the board by the gate. Win something, NAME.'],
    ['Rooster Ridge is the big oval next door. Come back when your car has doors.'],
    ['I plow in the morning and race in the evening. One time I mixed them up. Best corn we ever had.']] },
  sonny: { name: 'Sonny Burns', color: '#19b5fe', look: L('fanB', 'vern', '#19b5fe', '#fffdf4', '#c98556', '#1a1210', '#22242f'), says: [
    ['Sideburns. That is the shop, and that is me: Sonny Burns. Sit down. Stop moving.'],
    ['I once cut a driver\'s hair during a pit stop. Eleven seconds. He lost an ear warmer.'],
    ['Any look you want, NAME. The mirror is free. Regret is extra.']] },
  larry: { name: 'Loud Larry', color: '#8b4be0', look: L('fanA', 'otis', '#8b4be0', '#ffd12b', '#7a4a2c', '#1a1210', '#2b3550'), says: [
    ['WHAT? OH. HELLO. I AM LARRY. THE JUKEBOX WORKS. I THINK. I CANNOT HEAR IT.'],
    ['I PLAYED DRUMS AT THE TRACK. NOBODY NOTICED. THE CARS WERE ON.'],
    ['NICE KART, NAME. IT SOUNDS LIKE A B FLAT.']] },
  gill: { name: 'Finn Gill', color: '#12806a', look: L('fanE', 'stan', '#12806a', '#ffd12b', '#e0a070', '#8a3f1c', '#5a4632'), says: [
    ['Finn Gill, bait and tackle. I pay more for fish than Raylene. She thinks they stare.'],
    ['Your pond has ten kinds. The gold one only one person ever hooked. Your grandpa. It hooked him back.'],
    ['Evening fish are stranger fish, NAME. Write that down.']] },
  dolly: { name: 'Dolly Crumb', color: '#ff5fa8', look: L('fanC', 'mei', '#ffb0cf', '#fffdf4', '#ffd3ac', '#d9a441', '#fffdf4'), says: [
    ['Dolly Crumb. Bring me turnips or tomatoes and I will bake them into money.'],
    ['Raylene pays well for a pie. She says it is for customers. There are no customers. Only crumbs.'],
    ['Secret ingredient? Butter. The other secret ingredient is more butter.']] },
  rinse: { name: 'Rinse', color: '#1b6fe0', look: L('fanB', 'juno', '#1b6fe0', '#fffdf4', '#8d5a38', '#1a1210', '#5a6377'), says: [
    ['Spin Cycle Laundry. I am Rinse. My brother is Repeat. He is off today, and tomorrow, and so on.'],
    ['You would not believe what people leave in overalls. Check the lost and found, NAME. One look a day.'],
    ['Mud, oil, gravy. I can read a whole race off one shirt.']] },
  stamp: { name: 'Penny Stamp', color: '#d7263d', look: L('fanC', 'rosa', '#d7263d', '#ffd12b', '#f7cfae', '#5a3a22', '#2b3550'), says: [
    ['Post office. Penny Stamp. The order board in here is the same one as at your place. Saves you the drive.'],
    ['I deliver everything on time. The time just varies.'],
    ['There is a letter here for your grandpa from 1968, NAME. It says "nice corner".']] },
  cop: { name: 'Officer Slow', color: '#2b3550', look: L('fanB', 'chief', '#2f5fa8', '#ffd12b', '#c98556', '#1a1210', '#22242f'), says: [
    ['Officer Slow. It is a name and an instruction.'],
    ['I have written one ticket in nine years, NAME. It was to a tractor. We are friends now.'],
    ['Race on the track, not on Main Street. I nap on Main Street.']] },
  jog: { name: 'Lap Lucy', color: '#ff7a1a', look: L('fanA', 'lou', '#ff7a1a', '#fffdf4', '#a86b3e', '#1a1210', '#8b4be0'), says: [
    ['Cannot stop! Lap forty! Of the block!'],
    ['I pit for snacks every nine laps, NAME. Two bananas, no tires.']] },
  gramps: { name: 'Old Pete', color: '#8a5228', look: L('fanE', 'earl', '#c9b48a', '#8a5228', '#f1c096', '#e8e4da', '#5a4632'), says: [
    ['In my day the track was square. We went through a lot of front ends.'],
    ['I feed the ducks. There is one duck. She is doing very well.'],
    ['You have your grandpa\'s walk, NAME. He got it from carrying a toolbox on one side.']] },
  rosie: { name: 'Rosie Rivet', color: '#ff3b2f', look: L('fanB', 'juno', '#d7263d', '#fffdf4', '#e0a070', '#1a1210', '#2f5fa8'), says: [
    ['Rosie. I weld fences by day. By night I weld better fences.'],
    ['Cows and chickens? You need a good pen first, NAME. Fence, gate, no gaps. They know about gaps.']] },
  skeeter: { name: 'Skeeter', color: '#2fae5a', look: { ...L('fanE', 'dot', '#2fae5a', '#ffd12b', '#8d5a38', '#1a1210', '#d7263d'), tall: .84 }, says: [
    ['I am going to beat Pocket in a race. He does not know there is a race.'],
    ['My mom says no karts until I am ten. I am nine and three quarters. That is ten, rounded.']] },
  mayor: { name: 'Mayor Pothole', color: '#d7263d', look: L('fanB', 'gus', '#22242f', '#d7263d', '#f1c096', '#c9ccd4', '#22242f'), says: [
    ['Mayor Pothole! I ran on fixing the roads, NAME. I also ran out of money.'],
    ['Reverse Street is one of my best ideas. Nobody knows which way to go, so nobody speeds.'],
    ['Eagle Factory keeps this town alive. If that track ever closes, all we have left is the fountain.']] },
  bea: { name: 'Bea Keeper', color: '#ffd12b', look: L('fanC', 'lou', '#ffd12b', '#22242f', '#8d5a38', '#1a1210', '#5a4632'), says: [
    ['Bea Keeper. No bees at the moment. They did not come back from vacation.'],
    ['Plant flowers near your place, NAME. For the look. And in case my bees call.']] },
  chip: { name: 'Chip Shoulder', color: '#1b6fe0', look: L('fanB', 'ace', '#1b6fe0', '#ffd12b', '#e0a070', '#d9a441', '#3b4152'), says: [
    ['I should have won at Eagle Factory last week. The mud was biased.'],
    ['Slow in, fast out, NAME. I do fast in, no out.']] },
  repeat: { name: 'Repeat', color: '#19b5fe', look: L('fanE', 'juno', '#19b5fe', '#fffdf4', '#8d5a38', '#1a1210', '#5a6377'), says: [
    ['I am Repeat. My brother is Rinse. It is my day off.'],
    ['It is my day off. My brother is Rinse. I am Repeat.']] },
  earle: { name: 'Earl E.', color: '#ff7a1a', look: L('earl', 'earl', '#ff7a1a', '#22242f', '#c98556', '#5a3a22', '#2b3550', 0), says: [
    ['Earl E. First on the grid at every race. Not the front. Just first to arrive.'],
    ['Races at Eagle Factory start when you do, NAME. I have been there since four.']] },
  tilly: { name: 'Tilly Tailgate', color: '#ff5fa8', look: L('fanA', 'dot', '#ff5fa8', '#19b5fe', '#ffd3ac', '#b5431f', '#fffdf4'), says: [
    ['I go to every race. I have never seen one. I am here for the snacks.'],
    ['The bench in the park is the best seat in town, NAME. It reclines. It should not.']] },
  annie: { name: 'Flag Annie', color: '#ff7a1a', look: L('fanB', 'pip', '#ff7a1a', '#fffdf4', '#a86b3e', '#1a1210', '#2b3550'), says: [
    ['Flag Annie. I wave the green one, the white one and the checkered one. The red one I keep in a drawer.', 'Sign up at my table. A season is all the races in the series. Top three at the end and you move up.'],
    ['Finished low? Sign up again, NAME. A new season starts whenever you do.']] },
  taxi: { name: 'Captain Taxi', color: '#19b5fe', look: L('fanB', 'chief', '#dfe5ee', '#19b5fe', '#c98556', '#c9ccd4', '#2b3550'), says: [
    ['Captain Taxi. Thirty years a pilot. Never left the ground. The view from a kart is better.', 'Karts turn both ways here. Sign up at the table.'],
    ['You are cleared for the first corner, NAME.']] },
  ted: { name: 'Turnstile Ted', color: '#1b6fe0', look: L('fanB', 'earl', '#1b6fe0', '#ffd12b', '#f1c096', '#8a3f1c', '#3b4152'), says: [
    ['Turnstile Ted. Every big series signs up at my table. Bring an invitation and a car. No car? I sell those too.', 'An invitation comes when you finish top three in the series below.'],
    ['I have been in this booth since 1988, NAME. I do not know how to get out.']] },
  ember: { name: 'Ember Anvil', color: '#ff7a1a', look: L('fanA', 'mei', '#5a6377', '#ff7a1a', '#8d5a38', '#1a1210', '#22242f'), says: [
    ['Ember Anvil. My mother is the Anvil, I am the Daughter. Bring me iron from the mine and I will make you anything that clanks.', 'You need a pickaxe down there. Build one at your workbench.'],
    ['Three iron and a coal make a steel bar, NAME. Cheaper than Darlene. Do not tell Darlene.']] },
  loosey: { name: 'Loosey Gravel', color: '#ff7a1a', look: { ...L('juno', 'mei', '#ff7a1a', '#22242f', '#c98556', '#8a3f1c', '#5a4632'), tall: 1.02 }, says: [
    ['Loosey Gravel. I run the rally. One car at a time, no traffic, no rivals. Plenty of trees.', 'I sit next to you and read the corners out loud. If I stop reading, I have closed my eyes.'],
    ['Fastest way round a tree is not through it, NAME. I have tested both.'],
    ['Dirt slides, tar bites. When the road turns gray, you can brake later.']] },
  rusty: { name: 'Rusty Wallet', color: '#8a5228', look: { ...L('fanB', 'gus', '#8a5228', '#ffd12b', '#f1c096', '#b5431f', '#22242f'), tall: 1.04 }, says: [
    ['Rusty Wallet. Two car dealerships, one speedboat, no regrets. You smell like a small garage.'],
    ['I bought a faster car this morning, NAME. I was bored.'],
    ['Money cannot buy talent. I checked. I offered.']] },
  cash: { name: 'Petty Cash', color: '#d7263d', look: { ...L('fanB', 'chief', '#22242f', '#ffd12b', '#f7cfae', '#1a1210', '#22242f'), tall: 1.06 }, says: [
    ['Petty Cash. I own the billboard you are blocking.'],
    ['Lovely valley. So much of it is not mine yet.'],
    ['You are good, NAME. I say that about things before I buy them.']] },
  wanda: { name: 'Wanda Purl', color: '#8b4be0', gift: ['tomatoSeed', 5], look: L('fanC', 'dot', '#8b4be0', '#ffd12b', '#a86b3e', '#c9ccd4', '#5a6377'), says: [
    ['Come in, NAME! Shoes off. Here, tomato seeds. I ordered yarn. The catalog and I disagree.'],
    ['I knit seat covers. I knitted a whole car once. It failed inspection.'],
    ['Tomatoes keep giving. Unlike my nephew.']] },
  doc: { name: 'Doc Gasket', color: '#19b5fe', gift: ['sprinkler', 1], look: L('fanB', 'mei', '#fffdf4', '#19b5fe', '#f7cfae', '#fffdf4', '#3b4152'), says: [
    ['Ah, a visitor! Take this sprinkler. It was going to be a rocket. It had other plans.'],
    ['I am building a car that runs on compliments. It is very slow, NAME. Rude town.'],
    ['Science is just fixing things before they break. Then breaking them.']] },
  mombob: { name: "Big Bob's Mom", color: '#ff5fa8', gift: ['chair', 1], look: { ...L('fanC', 'dot', '#ff5fa8', '#ffd12b', '#ffd3ac', '#b5431f', '#5a6377'), tall: .92 }, says: [
    ['You must be NAME. Robert talks about you. He says he does not, but he does. Take a chair. No, really, take it home.'],
    ['Is he telling people it is HIS truck? I signed for that truck.'],
    ['He sleeps with a night light shaped like a piston. You did not hear it from me.']] },
  kitty: { name: 'Kitty Litterman', color: '#ffd12b', gift: ['perch', 2], look: L('fanC', 'juno', '#ffd12b', '#8b4be0', '#e0a070', '#8a3f1c', '#8b4be0'), says: [
    ['Fourteen cats. You can only see one? That is how good they are. Here, two perch. They were for the cats. The cats said yes.'],
    ['This one is called Turbo. He has never moved.'],
    ['Do not sit there, NAME. Or there. Or there.']] }
} satisfies Record<string, Person>;
/** The names on their shirts. */
export const sewNames = () => { patch('Raylene', 3); patch('Josie', 12); patch('Virgil', 13); patch('Mabel', 11); patch('Bob', 6); };
export type Who = keyof typeof TOWN;
/** Someone standing in a place. With a `walk`, they stroll there and back. */
export interface Stand { who: Who; x: number; z: number; a: number; job: Job; tool?: Tool; walk?: [number, number]; /** Corners of a walk that goes round and round. */ way?: [number, number][]; /** Jogging. */ fast?: boolean }
