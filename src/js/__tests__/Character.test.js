import Character from '../Character';
import Bowman from '../Bowman';
import Swordsman from '../Swordsman';
import Magician from '../Magician';
import Daemon from '../Daemon';
import Undead from '../Undead';
import Zombie from '../Zombie';

test('creates Character with valid name and type', () => {
  const character = new Character('Hero', 'Bowman');

  expect(character).toEqual({
    name: 'Hero',
    type: 'Bowman',
    health: 100,
    level: 1,
  });
});

test('throws error for short name', () => {
  expect(() => new Character('A', 'Bowman')).toThrow('Invalid name');
});

test('throws error for long name', () => {
  expect(() => new Character('VeryLongName', 'Bowman')).toThrow('Invalid name');
});

test('throws error for invalid type', () => {
  expect(() => new Character('Hero', 'Invalid')).toThrow('Invalid type');
});

test('creates Bowman', () => {
  expect(new Bowman('Hero')).toEqual({
    name: 'Hero',
    type: 'Bowman',
    health: 100,
    level: 1,
    attack: 25,
    defence: 25,
  });
});

test('creates Swordsman', () => {
  expect(new Swordsman('Hero')).toEqual({
    name: 'Hero',
    type: 'Swordsman',
    health: 100,
    level: 1,
    attack: 40,
    defence: 10,
  });
});

test('creates Magician', () => {
  expect(new Magician('Hero')).toEqual({
    name: 'Hero',
    type: 'Magician',
    health: 100,
    level: 1,
    attack: 10,
    defence: 40,
  });
});

test('creates Daemon', () => {
  expect(new Daemon('Hero')).toEqual({
    name: 'Hero',
    type: 'Daemon',
    health: 100,
    level: 1,
    attack: 10,
    defence: 40,
  });
});

test('creates Undead', () => {
  expect(new Undead('Hero')).toEqual({
    name: 'Hero',
    type: 'Undead',
    health: 100,
    level: 1,
    attack: 25,
    defence: 25,
  });
});

test('creates Zombie', () => {
  expect(new Zombie('Hero')).toEqual({
    name: 'Hero',
    type: 'Zombie',
    health: 100,
    level: 1,
    attack: 40,
    defence: 10,
  });
});

test('levelUp increases level, attack and defence', () => {
  const hero = new Bowman('Robin');

  hero.health = 50;
  hero.levelUp();

  expect(hero.level).toBe(2);
  expect(hero.attack).toBe(30);
  expect(hero.defence).toBe(30);
  expect(hero.health).toBe(100);
});

test('levelUp throws error for dead character', () => {
  const hero = new Bowman('Robin');

  hero.health = 0;

  expect(() => hero.levelUp()).toThrow(
    'Cannot level up dead character',
  );
});

test('damage reduces health', () => {
  const hero = new Bowman('Robin');

  hero.damage(20);

  expect(hero.health).toBe(85);
});

test('health cannot become negative', () => {
  const hero = new Bowman('Robin');

  hero.damage(1000);

  expect(hero.health).toBe(0);
});

test('dead character does not receive damage', () => {
  const hero = new Bowman('Robin');

  hero.health = 0;
  hero.damage(100);

  expect(hero.health).toBe(0);
});
