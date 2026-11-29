import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=name=>readFileSync(new URL('../app/'+name,import.meta.url),'utf8');

test('optional game modes are lazy and have their own loading boundaries',()=>{
 const game=source('knopik-go.tsx');
 const modes=['ArcadeLibrary','CasinoGame','MiniGamePanel','DrinkGamePanel','LimeGame','BrainrotGame','RunnerGame','PitbullGame','CoopLobby','AdventureGame','NeighborhoodGame'];
 for(const mode of modes){
  assert.ok(game.includes('const '+mode+'=lazy(()=>import('),mode);
  assert.ok(game.includes('<Suspense fallback={<ModeLoading/>}><'+mode),mode);
 }
 assert.match(game,/function ModeLoading\(\)[\s\S]{0,200}hideFrameRate/);
});
test('paused neighborhood rendering has a one second refresh budget',()=>{
 const game=source('neighborhood-game.tsx');
 assert.match(game,/!engine\.paused\|\|!lastPaused\|\|now-lastPaint>=1000/);
 assert.match(game,/lastPaint=now;lastPaused=engine\.paused/);
});
