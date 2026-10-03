# データパックが読み込まれたときに実行される
tellraw @a {"text":"hello-pack を読み込みました！ /function hello:kit で初心者セット","color":"green"}
scoreboard objectives add hello_deaths deathCount "死亡回数"
scoreboard objectives setdisplay list hello_deaths
