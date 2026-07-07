def show_about():
    print("\n===== ABOUT NEXUS AI =====")
    print("Version : 0.2")
    print("Developer : Supriyo Hazra")
    print("Purpose : Personal Knowledge Brain")


def greet(name):
    print(f"\nWelcome back, {name}! 👋")


def calculator():
    print("\n===== CALCULATOR =====")

    num1 = float(input("Enter first number: "))
    num2 = float(input("Enter second number: "))

    print("Addition:", num1 + num2)
    print("Subtraction:", num1 - num2)
    print("Multiplication:", num1 * num2)

    if num2 != 0:
        print("Division:", num1 / num2)
    else:
        print("Cannot divide by zero.")