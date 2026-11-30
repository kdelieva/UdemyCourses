#len(12345)
len("12345") #Fixed

print(type(False))
print(type(123))
print(type("Nice!"))
print(type(0.123))

print("---------------------------------")

print("123" + "456")
print(int("123") + int("456"))

print("---------------------------------")

name = input("Enter your name: ")
name_length = len(name)
print(type(name_length))
letters_as_string_number = str(name_length)
print("Numbers of letters in your name: " + letters_as_string_number)