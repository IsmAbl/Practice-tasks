from datetime import datetime

DIGITS = {
    '0': ["****", "*  *", "*  *", "*  *", "****"],
    '1': ["   *", "   *", "   *", "   *", "   *"],
    '2': ["****", "   *", "****", "*  ", "****"],
    '3': ["****", "   *", "****", "   *", "****"],
    '4': ["*  *", "*  *", "****", "   *", "   *"],
    '5': ["****", "*   ", "****", "   *", "****"],
    '6': ["****", "*   ", "****", "*  *", "****"],
    '7': ["****", "   *", "   *", "   *", "   *"],
    '8': ["****", "*  *", "****", "*  *", "****"],
    '9': ["****", "*  *", "****", "   *", "****"]
}


def convert_to_stars(number):
    number_string = str(number)
    result = ""

    for row_index in range(5):
        line_buffer = ""
        for digit in number_string:
            if digit in DIGITS:
                line_buffer += DIGITS[digit][row_index] + "  "
        result += line_buffer + "\n"
    return result


def main():
    user_input = input("Введите дату рождения в формате ДД.ММ.ГГГГ: ")

    try:
        birth_date = datetime.strptime(user_input, "%d.%m.%Y")
    except ValueError:
        print("Ошибка! Неверный формат даты")
        return

    birth_year = birth_date.year
    today = datetime.today()

    age = today.year - birth_year
    if (today.month, today.day) < (birth_date.month, birth_date.day):
        age -= 1

    if (birth_year % 4 == 0 and birth_year % 100 != 0) or (birth_year % 400 == 0):
        year_status = f"Год рождения ({birth_year}) — ВИСОКОСНЫЙ"
    else:
        year_status = f"Год рождения ({birth_year}) — НЕ ВИСОКОСНЫЙ"

    star_age = convert_to_stars(age)

    print("\n Результаты ")
    print(year_status)
    print(f"Текущий возраст пользователя: {age} лет")
    print("Отображение возраста на табло:")
    print(star_age)


if __name__ == "__main__":
    main()