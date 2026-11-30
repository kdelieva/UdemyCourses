#Напиши кратка програма, която изчислява колко дни, седмици и месеци ти остават, ако доживееш до 90 години.

birth_year = 1990

total_years = 90 - (2026 - birth_year)

total_days = total_years * 365
total_weeks = total_years * 52
total_months = total_years * 12

print(f"Left months: {total_months}, Left weeks: {total_weeks}, Left days: {total_days}")