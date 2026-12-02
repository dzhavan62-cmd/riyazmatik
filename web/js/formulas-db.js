// Riyazmatik - Rəsmi JSON Bazasının Tam Dəqiq Mühərriki (Dəqiq Fiqur Vizuallaşdırması)

const mathDatabase = {
  "title": "Riyaziyyat qaydaları və düsturları",
  "language": "az",
  "version": "1.0",
  "description": "Məktəb riyaziyyatının əsas mövzuları, qaydaları və düsturları.",
  "categories": [
    {
      "id": "ededi_emeller",
      "name": "Ədədlər və hesab əməlləri",
      "topics": [
        {
          "id": "natural_ededler",
          "name": "Natural ədədlər",
          "rules": [
            "Natural ədədlər saymaq üçün istifadə olunur: 1, 2, 3, ...",
            "Toplama və vurma yerdəyişmə xassəsinə malikdir."
          ],
          "formulas": [
            { "name": "Toplamanın yerdəyişmə xassəsi", "expression": "a + b = b + a" },
            { "name": "Vurmanın yerdəyişmə xassəsi", "expression": "a \\cdot b = b \\cdot a" }
          ]
        },
        {
          "id": "tam_ededler",
          "name": "Tam ədədlər",
          "rules": [
            "Müsbət ədədlər sıfırdan böyük, mənfi ədədlər sıfırdan kiçikdir.",
            "Eyni işarəli ədədlər toplanarkən modulları toplanır və ortaq işarə saxlanılır.",
            "Müxtəlif işarəli ədədlər toplanarkən modulların fərqi tapılır və böyük modulun işarəsi götürülür."
          ],
          "formulas": [
            { "name": "Əks ədəd", "expression": "a + (-a) = 0" },
            { "name": "İşarələrin vurulması", "expression": "(+)\\cdot(+) = +; \\; (-)\\cdot(-) = +; \\; (+)\\cdot(-) = -" }
          ]
        },
        {
          "id": "kesrler",
          "name": "Adi kəsrlər",
          "rules": [
            "Məxrəclər eynidirsə, surətlər toplanır və ya çıxılır.",
            "Məxrəclər fərqlidirsə, əvvəl ortaq məxrəc tapılır.",
            "Kəsrləri bölərkən ikinci kəsr tərsinə çevrilib vurulur."
          ],
          "formulas": [
            { "name": "Toplama", "expression": "\\frac{a}{b} + \\frac{c}{b} = \\frac{a+c}{b}" },
            { "name": "Vurma", "expression": "\\frac{a}{b} \\cdot \\frac{c}{d} = \\frac{a \\cdot c}{b \\cdot d}" },
            { "name": "Bölmə", "expression": "\\frac{a}{b} : \\frac{c}{d} = \\frac{a \\cdot d}{b \\cdot c}" }
          ]
        },
        {
          "id": "onluq_kesrler",
          "name": "Onluq kəsrlər",
          "rules": [
            "Toplama və çıxmada vergüllər alt-alta yazılır.",
            "10, 100, 1000-ə vurduqda vergül uyğun olaraq 1, 2, 3 rəqəm sağa sürüşür.",
            "10, 100, 1000-ə böldükdə vergül uyğun olaraq 1, 2, 3 rəqəm sola sürüşür."
          ],
          "formulas": [
            { "name": "Faizin onluq kəsrə çevrilməsi", "expression": "p\\% = \\frac{p}{100}" }
          ]
        },
        {
          "id": "faiz",
          "name": "Faiz",
          "rules": [
            "Faiz yüzdə bir hissə deməkdir.",
            "Ədədin faizini tapmaq üçün ədədi faiz göstəricisinə vurub 100-ə bölürük."
          ],
          "formulas": [
            { "name": "Ədədin p faizi", "expression": "\\frac{N \\cdot p}{100}" },
            { "name": "Faizini tapmaq", "expression": "\\frac{\\text{hissə}}{\\text{tam}} \\cdot 100\\%" },
            { "name": "Faiz qədər artırma", "expression": "N \\cdot \\left(1 + \\frac{p}{100}\\right)" },
            { "name": "Faiz qədər azaltma", "expression": "N \\cdot \\left(1 - \\frac{p}{100}\\right)" }
          ]
        },
        {
          "id": "nisbet_proporsiya",
          "name": "Nisbət və tənasüb",
          "rules": [
            "Nisbət iki kəmiyyətin bölünməsi ilə müqayisəsidir.",
            "Tənasübdə kənar hədlərin hasili orta hədlərin hasilinə bərabərdir."
          ],
          "formulas": [
            { "name": "Tənasüb", "expression": "\\frac{a}{b} = \\frac{c}{d} \\implies a \\cdot d = b \\cdot c" },
            { "name": "Düz mütənasiblik", "expression": "y = kx" },
            { "name": "Tərs mütənasiblik", "expression": "y = \\frac{k}{x}" }
          ]
        }
      ]
    },
    {
      "id": "cebr",
      "name": "Cəbr",
      "topics": [
        {
          "id": "ifadeler",
          "name": "Cəbri ifadələr",
          "rules": [
            "Oxşar hədlər toplanarkən əmsallar toplanır, hərf hissəsi dəyişmir.",
            "Mötərizəni açarkən mötərizə qarşısındakı vuruq hər həddə vurulur."
          ],
          "formulas": [
            { "name": "Paylama xassəsi", "expression": "a(b + c) = ab + ac" },
            { "name": "Ortaq vuruğun mötərizəyə alınması", "expression": "ab + ac = a(b + c)" }
          ]
        },
        {
          "id": "qisaldilmis_vurma",
          "name": "Qısa vurma düsturları",
          "rules": [
            "Bu düsturlar ifadələri sürətli açmaq və vuruqlara ayırmaq üçün istifadə olunur."
          ],
          "formulas": [
            { "name": "Cəmin kvadratı", "expression": "(a+b)^2 = a^2 + 2ab + b^2" },
            { "name": "Fərqin kvadratı", "expression": "(a-b)^2 = a^2 - 2ab + b^2" },
            { "name": "Kvadratlar fərqi", "expression": "a^2 - b^2 = (a-b)(a+b)" },
            { "name": "Cəmin kubu", "expression": "(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3" },
            { "name": "Fərqin kubu", "expression": "(a-b)^3 = a^3 - 3a^2b + 3ab^2 - b^3" },
            { "name": "Kubların cəmi", "expression": "a^3+b^3 = (a+b)(a^2-ab+b^2)" },
            { "name": "Kubların fərqi", "expression": "a^3-b^3 = (a-b)(a^2+ab+b^2)" }
          ]
        },
        {
          "id": "quvvetler",
          "name": "Qüvvət və kök",
          "rules": [
            "Eyni əsaslı qüvvətlər vurularkən üstlər toplanır.",
            "Eyni əsaslı qüvvətlər bölünərkən üstlər çıxılır (əsas sıfır deyil).",
            "Sıfırdan fərqli ədədin sıfırıncı qüvvəti 1-dir."
          ],
          "formulas": [
            { "name": "Qüvvətlərin hasili", "expression": "a^m \\cdot a^n = a^{m+n}" },
            { "name": "Qüvvətlərin nisbəti", "expression": "\\frac{a^m}{a^n} = a^{m-n}, \\quad a \\neq 0" },
            { "name": "Qüvvətin qüvvəti", "expression": "(a^m)^n = a^{mn}" },
            { "name": "Hasilin qüvvəti", "expression": "(ab)^n = a^n b^n" },
            { "name": "Mənfi üst", "expression": "a^{-n} = \\frac{1}{a^n}, \\quad a \\neq 0" },
            { "name": "Kvadrat kök", "expression": "\\sqrt{a^2} = |a|" }
          ]
        },
        {
          "id": "xetti_tenlik",
          "name": "Xətti tənlik",
          "rules": [
            "Tənliyin hər iki tərəfinə eyni ədəd əlavə etmək və ya hər iki tərəfi eyni sıfırdan fərqli ədədə vurmaq olar.",
            "Naməlumun əmsalı sıfırdan fərqli olmalıdır."
          ],
          "formulas": [
            { "name": "Xətti tənliyin həlli", "expression": "ax + b = 0 \\implies x = -\\frac{b}{a}, \\quad a \\neq 0" }
          ]
        },
        {
          "id": "kvadrat_tenlik",
          "name": "Kvadrat tənlik",
          "rules": [
            "Kvadrat tənlik ax²+bx+c=0 şəklindədir və a sıfırdan fərqli olmalıdır.",
            "Diskriminant müsbətdirsə iki, sıfırdırsa bir (iki bərabər), mənfidirsə həqiqi kök yoxdur."
          ],
          "formulas": [
            { "name": "Diskriminant", "expression": "D = b^2 - 4ac" },
            { "name": "Köklər düsturu", "expression": "x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a}" },
            { "name": "Viyet teoremi", "expression": "x_1 + x_2 = -\\frac{b}{a}, \\quad x_1 \\cdot x_2 = \\frac{c}{a}" }
          ]
        },
        {
          "id": "berabersizlik",
          "name": "Bərabərsizliklər",
          "rules": [
            "Bərabərsizliyin hər iki tərəfi müsbət ədədə vurulduqda işarə dəyişmir.",
            "Mənfi ədədə vurduqda və ya böldükdə bərabərsizlik işarəsi əksinə çevrilir."
          ],
          "formulas": [
            { "name": "İşarənin dəyişməsi", "expression": "a < b, \\; k < 0 \\implies ka > kb" }
          ]
        },
        {
          "id": "funksiya",
          "name": "Funksiya və qrafiklər",
          "rules": [
            "Funksiya hər bir x qiymətinə yeganə y qiyməti uyğunlaşdırır.",
            "y=kx+b qrafiki düz xətdir."
          ],
          "formulas": [
            { "name": "Xətti funksiya", "expression": "y = kx + b" },
            { "name": "Düz mütənasib funksiya", "expression": "y = kx" },
            { "name": "Parabola", "expression": "y = ax^2 + bx + c" },
            { "name": "Parabolanın təpə nöqtəsi", "expression": "x_0 = -\\frac{b}{2a}" }
          ]
        }
      ]
    },
    {
      "id": "hendese",
      "name": "Həndəsə",
      "topics": [
        {
          "id": "bucaq",
          "name": "Bucaqlar",
          "rules": [
            "Düz bucaq 90°-dir.",
            "Açıq bucaq 180°-dir.",
            "Tam bucaq 360°-dir.",
            "Qonşu bucaqların cəmi 180° ola bilər; qarşılıqlı bucaqlar bərabərdir."
          ],
          "formulas": [
            { "name": "Tamamlayıcı bucaqlar", "expression": "\\alpha + \\beta = 90^\\circ" },
            { "name": "Bitişik bucaqlar", "expression": "\\alpha + \\beta = 180^\\circ" }
          ]
        },
        {
          "id": "ucbucaq",
          "name": "Üçbucaqlar",
          "rules": [
            "Üçbucağın daxili bucaqlarının cəmi 180°-dir.",
            "Bərabəryanlı üçbucaqda oturacağa bitişik bucaqlar bərabərdir.",
            "Düzbucaqlı üçbucaqda hipotenuz ən böyük tərəfdir."
          ],
          "formulas": [
            { "name": "Daxili bucaqların cəmi", "expression": "\\alpha + \\beta + \\gamma = 180^\\circ" },
            { "name": "Sahə", "expression": "S = \\frac{a \\cdot h}{2}" },
            { "name": "Heron düsturu", "expression": "S = \\sqrt{p(p-a)(p-b)(p-c)}, \\quad p=\\frac{a+b+c}{2}" },
            { "name": "Pifaqor teoremi", "expression": "c^2 = a^2 + b^2" }
          ]
        },
        {
          "id": "dordbucaqlar",
          "name": "Dördbucaqlar",
          "rules": [
            "Dördbucağın daxili bucaqlarının cəmi 360°-dir.",
            "Paraleloqramın qarşı tərəfləri və qarşı bucaqları bərabərdir.",
            "Düzbucaqlının bütün bucaqları 90°-dir.",
            "Kvadratın bütün tərəfləri bərabər, bütün bucaqları 90°-dir."
          ],
          "formulas": [
            { "name": "Dördbucağın bucaqları", "expression": "\\alpha + \\beta + \\gamma + \\delta = 360^\\circ" },
            { "name": "Düzbucaqlının sahəsi", "expression": "S = a \\cdot b" },
            { "name": "Düzbucaqlının perimetri", "expression": "P = 2(a+b)" },
            { "name": "Kvadratın sahəsi", "expression": "S = a^2" },
            { "name": "Kvadratın perimetri", "expression": "P = 4a" },
            { "name": "Paraleloqramın sahəsi", "expression": "S = a \\cdot h" },
            { "name": "Rombun sahəsi", "expression": "S = \\frac{d_1 \\cdot d_2}{2}" }
          ]
        },
        {
          "id": "dairə",
          "name": "Dairə və çevrə",
          "rules": [
            "Çevrənin radiusu mərkəzdən çevrənin istənilən nöqtəsinə qədər məsafədir.",
            "Diametr radiusun iki mislidir."
          ],
          "formulas": [
            { "name": "Diametr", "expression": "d = 2r" },
            { "name": "Çevrənin uzunluğu", "expression": "L = 2\\pi r = \\pi d" },
            { "name": "Dairənin sahəsi", "expression": "S = \\pi r^2" },
            { "name": "Sektorun sahəsi", "expression": "S = \\frac{\\alpha}{360^\\circ} \\cdot \\pi r^2" }
          ]
        },
        {
          "id": "oxsaliq",
          "name": "Oxşarlıq",
          "rules": [
            "Oxşar fiqurların uyğun bucaqları bərabər, uyğun tərəfləri mütənasibdir.",
            "Oxşarlıq əmsalı k olduqda perimetrlər k, sahələr k² dəfə dəyişir."
          ],
          "formulas": [
            { "name": "Tərəflərin nisbəti", "expression": "\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2} = k" },
            { "name": "Sahələrin nisbəti", "expression": "\\frac{S_1}{S_2} = k^2" }
          ]
        },
        {
          "id": "koordinat",
          "name": "Koordinat müstəvisi",
          "rules": [
            "Nöqtə (x;y) koordinatları ilə göstərilir.",
            "İki nöqtə arasındakı məsafə Pifaqor teoremi ilə tapılır."
          ],
          "formulas": [
            { "name": "İki nöqtə arasındakı məsafə", "expression": "d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}" },
            { "name": "Parçanın orta nöqtəsi", "expression": "M = \\left(\\frac{x_1+x_2}{2} ; \\frac{y_1+y_2}{2}\\right)" }
          ]
        },
        {
          "id": "faz_hendese",
          "name": "Fəza həndəsəsi",
          "rules": [
            "Prizmanın həcmi oturacağın sahəsi ilə hündürlüyün hasilidir.",
            "Silindrin həcmi oturacağın sahəsi ilə hündürlüyün hasilidir."
          ],
          "formulas": [
            { "name": "Kubun həcmi", "expression": "V = a^3" },
            { "name": "Kubun tam səthi", "expression": "S = 6a^2" },
            { "name": "Düzbucaqlı paralelepipedin həcmi", "expression": "V = a \\cdot b \\cdot c" },
            { "name": "Prizmanın həcmi", "expression": "V = S_o \\cdot h" },
            { "name": "Silindrin həcmi", "expression": "V = \\pi r^2 h" },
            { "name": "Silindrin yan səthi", "expression": "S_y = 2\\pi rh" },
            { "name": "Konusun həcmi", "expression": "V = \\frac{1}{3}\\pi r^2 h" },
            { "name": "Kürənin həcmi", "expression": "V = \\frac{4}{3}\\pi r^3" },
            { "name": "Kürənin səthi", "expression": "S = 4\\pi r^2" }
          ]
        }
      ]
    },
    {
      "id": "triqonometriya",
      "name": "Triqonometriya",
      "topics": [
        {
          "id": "triqonometrik_nisbetler",
          "name": "Triqonometrik funksiyalar",
          "rules": [
            "Düzbucaqlı üçbucaqda sinus qarşı katetin hipotenuza nisbətidir.",
            "Kosinus qonşu katetin hipotenuza nisbətidir.",
            "Tangens qarşı katetin qonşu katetə nisbətidir."
          ],
          "formulas": [
            { "name": "Sinus", "expression": "\\sin \\alpha = \\frac{\\text{qarşı katet}}{\\text{hipotenuz}}" },
            { "name": "Kosinus", "expression": "\\cos \\alpha = \\frac{\\text{qonşu katet}}{\\text{hipotenuz}}" },
            { "name": "Tangens", "expression": "\\tan \\alpha = \\frac{\\text{qarşı katet}}{\\text{qonşu katet}}" },
            { "name": "Əsas eynilik", "expression": "\\sin^2\\alpha + \\cos^2\\alpha = 1" },
            { "name": "Tangens eyniliyi", "expression": "\\tan \\alpha = \\frac{\\sin \\alpha}{\\cos \\alpha}" }
          ]
        },
        {
          "id": "xususi_bucaqlar",
          "name": "Xüsusi bucaqlar",
          "rules": [
            "Ən çox istifadə olunan bucaqlar 0°, 30°, 45°, 60° və 90°-dir."
          ],
          "formulas": [
            { "name": "sin 30°", "expression": "\\sin 30^\\circ = \\frac{1}{2}" },
            { "name": "cos 30°", "expression": "\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}" },
            { "name": "sin 45° = cos 45°", "expression": "\\sin 45^\\circ = \\cos 45^\\circ = \\frac{\\sqrt{2}}{2}" },
            { "name": "sin 60°", "expression": "\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}" },
            { "name": "cos 60°", "expression": "\\cos 60^\\circ = \\frac{1}{2}" },
            { "name": "sin 90°", "expression": "\\sin 90^\\circ = 1" },
            { "name": "cos 0°", "expression": "\\cos 0^\\circ = 1" }
          ]
        }
      ]
    },
    {
      "id": "ardicilliqlar",
      "name": "Ardıcıllıqlar",
      "topics": [
        {
          "id": "ededi_silsile",
          "name": "Ədədi silsilə",
          "rules": [
            "Ədədi silsilədə ardıcıl hədlərin fərqi sabitdir."
          ],
          "formulas": [
            { "name": "n-ci hədd", "expression": "a_n = a_1 + (n-1)d" },
            { "name": "İlk n həddin cəmi", "expression": "S_n = \\frac{n(a_1+a_n)}{2}" }
          ]
        },
        {
          "id": "hendesi_silsile",
          "name": "Həndəsi silsilə",
          "rules": [
            "Həndəsi silsilədə ardıcıl hədlərin nisbəti sabitdir."
          ],
          "formulas": [
            { "name": "n-ci hədd", "expression": "b_n = b_1 \\cdot q^{n-1}" },
            { "name": "İlk n həddin cəmi", "expression": "S_n = \\frac{b_1(q^n-1)}{q-1}, \\quad q \\neq 1" }
          ]
        }
      ]
    },
    {
      "id": "ehtimal_statistika",
      "name": "Ehtimal və statistika",
      "topics": [
        {
          "id": "ehtimal",
          "name": "Ehtimal",
          "rules": [
            "Bütün elementar nəticələr eyni ehtimallıdırsa, əlverişli nəticələrin sayı ümumi nəticələrin sayına bölünür.",
            "Ehtimal 0 ilə 1 arasında olur."
          ],
          "formulas": [
            { "name": "Klassik ehtimal", "expression": "P(A) = \\frac{m}{n}" },
            { "name": "Əks hadisə", "expression": "P(\\bar{A}) = 1 - P(A)" }
          ]
        },
        {
          "id": "statistika",
          "name": "Statistika",
          "rules": [
            "Ədədi orta qiymət cəmin elementlərin sayına bölünməsidir.",
            "Median sıralanmış verilənlərin ortasında yerləşən qiymətdir."
          ],
          "formulas": [
            { "name": "Ədədi orta", "expression": "\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n}" },
            { "name": "Dəyişmə genişliyi", "expression": "R = x_{\\max} - x_{\\min}" }
          ]
        }
      ]
    },
    {
      "id": "riyazi_analiz",
      "name": "Riyazi analizə giriş",
      "topics": [
        {
          "id": "limit",
          "name": "Limit anlayışı",
          "rules": [
            "Limit funksiyanın arqumenti müəyyən qiymətə yaxınlaşarkən funksiyanın yaxınlaşdığı qiyməti ifadə edir."
          ],
          "formulas": [
            { "name": "Sabitin limiti", "expression": "\\lim_{x \\to a} c = c" },
            { "name": "Xətti funksiyanın limiti", "expression": "\\lim_{x \\to a} x = a" }
          ]
        },
        {
          "id": "tureme",
          "name": "Törəmə",
          "rules": [
            "Törəmə funksiyanın dəyişmə sürətini göstərir.",
            "Cəmin törəməsi törəmələrin cəminə bərabərdir."
          ],
          "formulas": [
            { "name": "Qüvvət funksiyası", "expression": "(x^n)' = n \\cdot x^{n-1}" },
            { "name": "Sabit", "expression": "(c)' = 0" },
            { "name": "Cəm", "expression": "(f + g)' = f' + g'" },
            { "name": "Hasil", "expression": "(f \\cdot g)' = f'g + fg'" }
          ]
        },
        {
          "id": "inteqral",
          "name": "İnteqral",
          "rules": [
            "Müəyyən inteqral qrafik altında işarəli sahəni hesablamaqda istifadə olunur.",
            "İnteqral törəməyə əks əməliyyatdır."
          ],
          "formulas": [
            { "name": "Qüvvət funksiyasının inteqralı", "expression": "\\int x^n \, dx = \\frac{x^{n+1}}{n+1} + C, \\quad n \\neq -1" },
            { "name": "Sabitin inteqralı", "expression": "\\int c \, dx = cx + C" }
          ]
        }
      ]
    }
  ]
};

function getGeometryDiagramSVG(topicId, formName) {
    if (topicId === 'bucaq') {
        if (formName.includes('Tamamlayıcı') || formName.includes('90')) {
            return `
            <div style="text-align:center; margin: 0.75rem 0; padding: 0.5rem; background: rgba(255,255,255,0.02); border-radius: 12px; border:1px solid rgba(255,255,255,0.05);">
                <svg width="120" height="90" viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <line x1="20" y1="70" x2="100" y2="70" stroke="#38bdf8" stroke-width="2.5"/>
                    <line x1="20" y1="70" x2="20" y2="10" stroke="#38bdf8" stroke-width="2.5"/>
                    <line x1="20" y1="70" x2="80" y2="20" stroke="#f59e0b" stroke-width="2" stroke-dasharray="3 3"/>
                    <rect x="20" y="58" width="12" height="12" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
                    <text x="35" y="55" fill="#38bdf8" font-size="12" font-weight="bold">α</text>
                    <text x="50" y="38" fill="#f59e0b" font-size="12" font-weight="bold">β</text>
                </svg>
                <div style="font-size:0.75rem; color:#94a3b8; margin-top:0.2rem;">Tamamlayıcı Bucaqlı (α + β = 90°)</div>
            </div>`;
        } else {
            return `
            <div style="text-align:center; margin: 0.75rem 0; padding: 0.5rem; background: rgba(255,255,255,0.02); border-radius: 12px; border:1px solid rgba(255,255,255,0.05);">
                <svg width="140" height="70" viewBox="0 0 140 70" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <line x1="10" y1="55" x2="130" y2="55" stroke="#38bdf8" stroke-width="2.5"/>
                    <line x1="70" y1="55" x2="110" y2="15" stroke="#f59e0b" stroke-width="2.5"/>
                    <path d="M 90 55 A 20 20 0 0 0 82 43" fill="none" stroke="#38bdf8" stroke-width="2"/>
                    <path d="M 82 43 A 20 20 0 0 0 50 55" fill="none" stroke="#10b981" stroke-width="2"/>
                    <text x="52" y="48" fill="#10b981" font-size="11" font-weight="bold">α</text>
                    <text x="85" y="48" fill="#38bdf8" font-size="11" font-weight="bold">β</text>
                </svg>
                <div style="font-size:0.75rem; color:#94a3b8; margin-top:0.2rem;">Bitişik / Qonşu Bucaqlar (α + β = 180°)</div>
            </div>`;
        }
    }

    if (topicId === 'ucbucaq') {
        if (formName.includes('Pifaqor')) {
            return `
            <div style="text-align:center; margin: 0.75rem 0; padding: 0.5rem; background: rgba(255,255,255,0.02); border-radius: 12px; border:1px solid rgba(255,255,255,0.05);">
                <svg width="130" height="90" viewBox="0 0 130 90" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <polygon points="20,75 110,75 20,15" fill="rgba(56, 189, 248, 0.1)" stroke="#38bdf8" stroke-width="2.5"/>
                    <rect x="20" y="63" width="12" height="12" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
                    <text x="8" y="50" fill="#f59e0b" font-size="12" font-weight="bold">a</text>
                    <text x="60" y="88" fill="#f59e0b" font-size="12" font-weight="bold">b</text>
                    <text x="70" y="40" fill="#38bdf8" font-size="13" font-weight="bold">c</text>
                </svg>
                <div style="font-size:0.75rem; color:#94a3b8; margin-top:0.2rem;">Düzbucaqlı Üçbucaq (c² = a² + b²)</div>
            </div>`;
        } else if (formName.includes('Daxili')) {
            return `
            <div style="text-align:center; margin: 0.75rem 0; padding: 0.5rem; background: rgba(255,255,255,0.02); border-radius: 12px; border:1px solid rgba(255,255,255,0.05);">
                <svg width="130" height="90" viewBox="0 0 130 90" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <polygon points="15,75 115,75 65,15" fill="rgba(16, 185, 129, 0.1)" stroke="#10b981" stroke-width="2.5"/>
                    <text x="30" y="70" fill="#f59e0b" font-size="11" font-weight="bold">α</text>
                    <text x="90" y="70" fill="#f59e0b" font-size="11" font-weight="bold">β</text>
                    <text x="62" y="32" fill="#f59e0b" font-size="11" font-weight="bold">γ</text>
                </svg>
                <div style="font-size:0.75rem; color:#94a3b8; margin-top:0.2rem;">Daxili Bucaqlı Üçbucaq (α + β + γ = 180°)</div>
            </div>`;
        } else {
            return `
            <div style="text-align:center; margin: 0.75rem 0; padding: 0.5rem; background: rgba(255,255,255,0.02); border-radius: 12px; border:1px solid rgba(255,255,255,0.05);">
                <svg width="130" height="90" viewBox="0 0 130 90" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <polygon points="15,75 115,75 65,15" fill="rgba(16, 185, 129, 0.1)" stroke="#10b981" stroke-width="2.5"/>
                    <line x1="65" y1="15" x2="65" y2="75" stroke="#f59e0b" stroke-width="2" stroke-dasharray="3 3"/>
                    <text x="68" y="50" fill="#f59e0b" font-size="11">h</text>
                    <text x="62" y="88" fill="#10b981" font-size="12" font-weight="bold">a</text>
                </svg>
                <div style="font-size:0.75rem; color:#94a3b8; margin-top:0.2rem;">Üçbucağın Sahəsi (S = a·h / 2)</div>
            </div>`;
        }
    }

    if (topicId === 'dordbucaqlar') {
        if (formName.includes('Romb')) {
            return `
            <div style="text-align:center; margin: 0.75rem 0; padding: 0.5rem; background: rgba(255,255,255,0.02); border-radius: 12px; border:1px solid rgba(255,255,255,0.05);">
                <svg width="120" height="90" viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <polygon points="60,10 110,45 60,80 10,45" fill="rgba(168, 85, 247, 0.1)" stroke="#c084fc" stroke-width="2.5"/>
                    <line x1="10" y1="45" x2="110" y2="45" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="3 3"/>
                    <line x1="60" y1="10" x2="60" y2="80" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="3 3"/>
                    <text x="65" y="30" fill="#f59e0b" font-size="10">d₁</text>
                    <text x="80" y="42" fill="#f59e0b" font-size="10">d₂</text>
                </svg>
                <div style="font-size:0.75rem; color:#94a3b8; margin-top:0.2rem;">Romb (S = d₁·d₂ / 2)</div>
            </div>`;
        } else if (formName.includes('Kvadrat')) {
            return `
            <div style="text-align:center; margin: 0.75rem 0; padding: 0.5rem; background: rgba(255,255,255,0.02); border-radius: 12px; border:1px solid rgba(255,255,255,0.05);">
                <svg width="90" height="85" viewBox="0 0 90 85" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="15" y="10" width="60" height="60" rx="4" fill="rgba(168, 85, 247, 0.1)" stroke="#c084fc" stroke-width="2.5"/>
                    <text x="42" y="8" fill="#c084fc" font-size="11" font-weight="bold">a</text>
                    <text x="78" y="42" fill="#c084fc" font-size="11" font-weight="bold">a</text>
                </svg>
                <div style="font-size:0.75rem; color:#94a3b8; margin-top:0.2rem;">Kvadrat (S = a², P = 4a)</div>
            </div>`;
        } else {
            return `
            <div style="text-align:center; margin: 0.75rem 0; padding: 0.5rem; background: rgba(255,255,255,0.02); border-radius: 12px; border:1px solid rgba(255,255,255,0.05);">
                <svg width="130" height="80" viewBox="0 0 130 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="20" y="15" width="90" height="50" rx="4" fill="rgba(168, 85, 247, 0.1)" stroke="#c084fc" stroke-width="2.5"/>
                    <text x="60" y="10" fill="#c084fc" font-size="11" font-weight="bold">a</text>
                    <text x="115" y="42" fill="#c084fc" font-size="11" font-weight="bold">b</text>
                </svg>
                <div style="font-size:0.75rem; color:#94a3b8; margin-top:0.2rem;">Düzbucaqlı (S = a·b, P = 2(a+b))</div>
            </div>`;
        }
    }

    if (topicId === 'dairə') {
        if (formName.includes('Diametr')) {
            return `
            <div style="text-align:center; margin: 0.75rem 0; padding: 0.5rem; background: rgba(255,255,255,0.02); border-radius: 12px; border:1px solid rgba(255,255,255,0.05);">
                <svg width="110" height="90" viewBox="0 0 110 90" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="55" cy="45" r="35" fill="rgba(6, 182, 212, 0.1)" stroke="#22d3ee" stroke-width="2.5"/>
                    <line x1="20" y1="45" x2="90" y2="45" stroke="#f59e0b" stroke-width="2"/>
                    <circle cx="55" cy="45" r="3" fill="#22d3ee"/>
                    <text x="50" y="38" fill="#f59e0b" font-size="12" font-weight="bold">d = 2r</text>
                </svg>
                <div style="font-size:0.75rem; color:#94a3b8; margin-top:0.2rem;">Diametr (d = 2r)</div>
            </div>`;
        } else {
            return `
            <div style="text-align:center; margin: 0.75rem 0; padding: 0.5rem; background: rgba(255,255,255,0.02); border-radius: 12px; border:1px solid rgba(255,255,255,0.05);">
                <svg width="110" height="90" viewBox="0 0 110 90" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="55" cy="45" r="35" fill="rgba(6, 182, 212, 0.1)" stroke="#22d3ee" stroke-width="2.5"/>
                    <circle cx="55" cy="45" r="3" fill="#22d3ee"/>
                    <line x1="55" y1="45" x2="90" y2="45" stroke="#f59e0b" stroke-width="2"/>
                    <text x="70" y="40" fill="#f59e0b" font-size="12" font-weight="bold">r</text>
                </svg>
                <div style="font-size:0.75rem; color:#94a3b8; margin-top:0.2rem;">Dairə və Çevrə (S = π r², L = 2π r)</div>
            </div>`;
        }
    }

    if (topicId === 'oxsaliq') {
        return `
        <div style="text-align:center; margin: 0.75rem 0; padding: 0.5rem; background: rgba(255,255,255,0.02); border-radius: 12px; border:1px solid rgba(255,255,255,0.05);">
            <svg width="130" height="80" viewBox="0 0 130 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polygon points="10,65 50,65 30,30" fill="rgba(56, 189, 248, 0.15)" stroke="#38bdf8" stroke-width="2"/>
                <polygon points="65,65 125,65 95,10" fill="rgba(56, 189, 248, 0.15)" stroke="#38bdf8" stroke-width="2"/>
                <text x="25" y="77" fill="#38bdf8" font-size="10">Δ₁</text>
                <text x="90" y="77" fill="#38bdf8" font-size="10">Δ₂</text>
            </svg>
            <div style="font-size:0.75rem; color:#94a3b8; margin-top:0.2rem;">Oxşar Fiqurlar (a₁/a₂ = k, S₁/S₂ = k²)</div>
        </div>`;
    }

    if (topicId === 'koordinat') {
        return `
        <div style="text-align:center; margin: 0.75rem 0; padding: 0.5rem; background: rgba(255,255,255,0.02); border-radius: 12px; border:1px solid rgba(255,255,255,0.05);">
            <svg width="130" height="85" viewBox="0 0 130 85" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="15" y1="70" x2="115" y2="70" stroke="#64748b" stroke-width="1.5"/>
                <line x1="25" y1="80" x2="25" y2="10" stroke="#64748b" stroke-width="1.5"/>
                <line x1="40" y1="55" x2="100" y2="25" stroke="#f59e0b" stroke-width="2.5"/>
                <circle cx="40" cy="55" r="3" fill="#38bdf8"/>
                <circle cx="100" cy="25" r="3" fill="#38bdf8"/>
                <circle cx="70" cy="40" r="3" fill="#10b981"/>
                <text x="35" y="68" fill="#38bdf8" font-size="9">A(x₁,y₁)</text>
                <text x="95" y="20" fill="#38bdf8" font-size="9">B(x₂,y₂)</text>
                <text x="65" y="35" fill="#10b981" font-size="9">M</text>
            </svg>
            <div style="font-size:0.75rem; color:#94a3b8; margin-top:0.2rem;">Koordinat Müstəvisi & Məsafə</div>
        </div>`;
    }

    if (topicId === 'faz_hendese') {
        if (formName.includes('Kub')) {
            return `
            <div style="text-align:center; margin: 0.75rem 0; padding: 0.5rem; background: rgba(255,255,255,0.02); border-radius: 12px; border:1px solid rgba(255,255,255,0.05);">
                <svg width="100" height="85" viewBox="0 0 100 85" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="15" y="25" width="50" height="50" rx="3" fill="rgba(59, 130, 246, 0.15)" stroke="#3b82f6" stroke-width="2"/>
                    <rect x="35" y="10" width="50" height="50" rx="3" fill="rgba(59, 130, 246, 0.15)" stroke="#3b82f6" stroke-width="2"/>
                    <line x1="15" y1="25" x2="35" y2="10" stroke="#3b82f6" stroke-width="2"/>
                    <line x1="65" y1="25" x2="85" y2="10" stroke="#3b82f6" stroke-width="2"/>
                    <line x1="15" y1="75" x2="35" y2="60" stroke="#3b82f6" stroke-width="2"/>
                    <line x1="65" y1="75" x2="85" y2="60" stroke="#3b82f6" stroke-width="2"/>
                </svg>
                <div style="font-size:0.75rem; color:#94a3b8; margin-top:0.2rem;">3D Kub (V = a³, S = 6a²)</div>
            </div>`;
        } else if (formName.includes('Kürə')) {
            return `
            <div style="text-align:center; margin: 0.75rem 0; padding: 0.5rem; background: rgba(255,255,255,0.02); border-radius: 12px; border:1px solid rgba(255,255,255,0.05);">
                <svg width="100" height="85" viewBox="0 0 100 85" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="42" r="32" fill="rgba(6, 182, 212, 0.15)" stroke="#22d3ee" stroke-width="2.5"/>
                    <ellipse cx="50" cy="42" rx="32" ry="10" fill="none" stroke="#22d3ee" stroke-width="1.5" stroke-dasharray="3 3"/>
                    <line x1="50" y1="42" x2="82" y2="42" stroke="#f59e0b" stroke-width="2"/>
                    <text x="65" y="38" fill="#f59e0b" font-size="10" font-weight="bold">r</text>
                </svg>
                <div style="font-size:0.75rem; color:#94a3b8; margin-top:0.2rem;">3D Kürə (V = 4/3 π r³, S = 4π r²)</div>
            </div>`;
        } else {
            return `
            <div style="text-align:center; margin: 0.75rem 0; padding: 0.5rem; background: rgba(255,255,255,0.02); border-radius: 12px; border:1px solid rgba(255,255,255,0.05);">
                <svg width="110" height="85" viewBox="0 0 110 85" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <ellipse cx="55" cy="20" rx="32" ry="10" fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" stroke-width="2"/>
                    <line x1="23" y1="20" x2="23" y2="60" stroke="#3b82f6" stroke-width="2"/>
                    <line x1="87" y1="20" x2="87" y2="60" stroke="#3b82f6" stroke-width="2"/>
                    <ellipse cx="55" cy="60" rx="32" ry="10" fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" stroke-width="2"/>
                    <text x="92" y="42" fill="#f59e0b" font-size="10">h</text>
                </svg>
                <div style="font-size:0.75rem; color:#94a3b8; margin-top:0.2rem;">Silindr / Prizma (V = S_o · h)</div>
            </div>`;
        }
    }

    return '';
}

function renderFormulasFromJSON(filterCat = 'all') {
    const container = document.getElementById('formulas-container');
    if (!container) return;

    container.innerHTML = '';

    mathDatabase.categories.forEach(cat => {
        if (filterCat !== 'all' && cat.id !== filterCat) return;

        cat.topics.forEach(topic => {
            topic.formulas.forEach(form => {
                const card = document.createElement('div');
                card.className = 'formula-card-item';
                card.setAttribute('data-category', cat.id);

                let badgeColor = 'badge-blue';
                if (cat.id === 'hendese') badgeColor = 'badge-green';
                if (cat.id === 'triqonometriya') badgeColor = 'badge-pink';
                if (cat.id === 'riyazi_analiz') badgeColor = 'badge-purple';

                let rulesText = topic.rules ? topic.rules.join(' ') : '';

                let katexHtml = form.expression;
                if (window.katex) {
                    try {
                        katexHtml = katex.renderToString(form.expression, { displayMode: true, throwOnError: false });
                    } catch (e) {
                        katexHtml = form.expression;
                    }
                }

                const diagramSvg = getGeometryDiagramSVG(topic.id, form.name);

                card.innerHTML = `
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span class="badge ${badgeColor}">${cat.name}</span>
                        <button class="btn-copy-f" onclick="copyFormulaText('${form.name}: ${form.expression}')">📋 Düsturu Kopyala</button>
                    </div>
                    <h3 style="font-size: 1.15rem; font-weight: 700; margin-top: 0.8rem; color: #fff;">${form.name}</h3>
                    <div style="font-size: 0.82rem; color: #94a3b8; margin-top:0.3rem; line-height: 1.4;"><strong>${topic.name}:</strong> ${rulesText}</div>
                    ${diagramSvg}
                    <div class="formula-display">${katexHtml}</div>
                `;
                container.appendChild(card);
            });
        });
    });
}

function renderLessonsFromJSON(filterCat = 'all') {
    const container = document.getElementById('topics-grid-dynamic');
    if (!container) return;

    container.innerHTML = '';

    mathDatabase.categories.forEach(cat => {
        if (filterCat !== 'all' && cat.id !== filterCat) return;

        cat.topics.forEach(topic => {
            const card = document.createElement('div');
            card.className = 'topic-card-item';

            let rulesHtml = topic.rules.map(r => `• ${r}`).join('<br>');
            let formulasHtml = topic.formulas.map(f => {
                let exprHtml = f.expression;
                if (window.katex) {
                    try {
                        exprHtml = katex.renderToString(f.expression, { displayMode: false, throwOnError: false });
                    } catch (e) {}
                }
                return `<strong>${f.name}:</strong> ${exprHtml}`;
            }).join('<br>');

            const diagramSvg = getGeometryDiagramSVG(topic.id, topic.name);

            card.innerHTML = `
                <div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.8rem;">
                        <div class="topic-icon-box bg-blue" style="margin-bottom:0;">📚</div>
                        <span class="badge badge-blue" style="font-size:0.75rem;">${cat.name}</span>
                    </div>
                    <h4 style="font-size: 1.25rem; font-weight: 800; color: #fff; margin-bottom: 0.8rem;">${topic.name}</h4>
                    ${diagramSvg}
                    <div style="margin-bottom: 1.25rem;">
                        <div class="rule-box">${rulesHtml}</div>
                        <div class="formula-box">${formulasHtml}</div>
                    </div>
                </div>
                <div class="cta-btn-group">
                    <a href="calculators.html" class="btn-topic-link btn-link-sec">📖 Düstura bax</a>
                    <a href="quiz.html" class="btn-topic-link btn-link-pri">🎯 Sınağı İşlə</a>
                </div>
            `;
            container.appendChild(card);
        });
    });
}

window.addEventListener('DOMContentLoaded', () => {
    renderFormulasFromJSON('all');
    renderLessonsFromJSON('all');
});
