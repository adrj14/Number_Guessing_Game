import random
number = random.randint(1, 100)
attempts = 7
while(attempts > 0):
 guess = int(input("Guess:"))
 if guess > number:
    print("Lower⬇️")
 elif guess < number:
    print("Higher⬆️")
 else:
    print("Correct!🎉")
    break
 attempts -= 1
 print("Attempts Left:", attempts)

 if attempts == 0:
    print("Game Over!😢")
    print("The Number Was: ", number)