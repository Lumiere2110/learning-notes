# /function hello:kit で実行。実行した人に初心者セットを渡す
give @s minecraft:stone_sword
give @s minecraft:bread 16
give @s minecraft:torch 32
tellraw @s {"text":"初心者セットを受け取りました","color":"aqua"}
