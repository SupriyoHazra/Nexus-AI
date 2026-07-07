from functions import show_about, greet, calculator

print("=" * 50)
print("Welcome to Nexus AI")
print("=" * 50)

name = input("Enter your name: ")

while True:

    print("\n===== MENU =====")
    print("1. About")
    print("2. Calculator")
    print("3. Greet Me")
    print("4. Exit")

    choice = input("Enter choice: ")

    if choice == "1":
        show_about()

    elif choice == "2":
        calculator()

    elif choice == "3":
        greet(name)

    elif choice == "4":
        print("Goodbye!")
        break

    else:
        print("Invalid choice!")