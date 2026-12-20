EVOCABANK — ՈւՍՈՒՄՆԱԿԱՆ ԿԱՅՔԻ ՆԱԽԱԳԻԾ

Նախագծի կառուցվածքը
-------------------
evocabank-project/
  index.html
  loans.html
  cards.html
  css/
    style.css
  js/
    script.js
  images/
  README.txt

ԲԱՑԵԼԸ VS CODE-ՈՒՄ
-------------------
1. ZIP-ը բացիր (Extract All)։
2. VS Code-ում ընտրիր File → Open Folder։
3. Բացիր evocabank-project պանակը։
4. Բացիր index.html-ը և գործարկիր Live Server-ով (եթե տեղադրված է)։
   Կարող ես նաև index.html-ը բացել անմիջապես բրաուզերում։

ՏԵՐՄԻՆԱԼԻ ՀՐԱՄԱՆՆԵՐ — GITHUB
-----------------------------
PowerShell-ում մտիր նախագծի պանակը։ Օրինակ՝

cd "$HOME\Desktop\evocabank-project"

Այնուհետև՝

git init
git add .
git commit -m "Create Evocabank website"
git branch -M main
git remote add origin https://github.com/ՔՈ-USERNAME/ՔՈ-REPOSITORY.git
git push -u origin main

Նշում. remote հրամանում ՔՈ-USERNAME և ՔՈ-REPOSITORY բառերը փոխարինիր
քո GitHub օգտանունով և repository-ի անունով։

ԷՋԵՐ
----
Գլխավոր էջ՝ index.html
Վարկեր՝ loans.html
Քարտեր՝ cards.html

ՆԱԽԱԳԾԻ ՄԱՍԻՆ
-------------
Սա HTML/CSS/JavaScript ուսումնական վերակառուցում է։
Այն Evocabank-ի պաշտոնական կայքի կոդը չէ և չի իրականացնում բանկային գործարքներ։
Որոշ ցուցադրված պայմաններ օրինակային են. իրական պայմանները ստուգիր բանկի պաշտոնական կայքում։
