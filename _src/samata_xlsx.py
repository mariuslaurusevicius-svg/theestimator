"""Sąmatos šablonai files/*.xlsx (EN, LT, RU). Paleisti: python _src/samata_xlsx.py
Po to Excel per COM perskaičiuoja formules, kad sumos matytųsi ir telefono peržiūroje."""
import os
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter as CL
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
T = {
 'lt': dict(file='samatos-pavyzdys', s=['Kiekiai', 'Sąmata', 'Pasiūlymas'], cur=' €', tax=.21,
  yellow='Pildykite geltonus langelius. Kiti susiskaičiuoja patys.',
  q=['Nr.', 'Patalpa', 'Ilgis, m', 'Plotis, m', 'Aukštis, m', 'Angos, m²', 'Grindys, m²', 'Lubos, m²', 'Sienos be angų, m²', 'Perimetras, m'], room='Vonios kambarys', total='Iš viso', qh='Patalpų kiekiai',
  eh='Darbų sąmata', ex='KAINOS – TIK PAVYZDYS. Pakeiskite savo kainomis be PVM. Naują darbą įterpkite tarp skyriaus eilučių ir nukopijuokite formules.',
  e=['Nr.', 'Darbas', 'Vnt.', 'Kiekis', 'Darbas už vnt.', 'Medžiagos už vnt.', 'Darbas', 'Medžiagos', 'Iš viso'],
  sec=[('Ardymas ir paruošimas', ['Senų plytelių nudaužymas', 'Šiukšlių išnešimas ir išvežimas', 'Patalpų uždengimas']), ('Pagrindas', ['Gruntavimas', 'Sienų lyginimas', 'Grindų lyginimas']), ('Hidroizoliacija', ['Hidroizoliacija, 2 sluoksniai', 'Sandarinimo juosta']), ('Apdaila', ['Sienų plytelių klijavimas', 'Grindų plytelių klijavimas', 'Siūlių glaistymas ir silikonas']), ('Užbaigimas', ['Galutinis valymas'])], set='kompl.', m='m',
  sum=['Darbai', 'Medžiagos', 'Darbai ir medžiagos', 'Pridėtinės išlaidos', 'Pelnas', 'Rezervas', 'Suma be PVM', 'PVM', 'Suma su PVM'],
  ph='Komercinis pasiūlymas', pf=['Rangovas', 'Įmonės kodas, PVM kodas', 'Telefonas, el. paštas', 'Užsakovas', 'Objekto adresas', 'Data', 'Pasiūlymas galioja iki'], pt=['Darbų grupė', 'Kaina be PVM'],
  pi='Į kainą įtraukta', pil=['Visi sąmatoje išvardyti darbai ir medžiagos', 'Šiukšlių išvežimas', 'Galutinis valymas'], pn='Į kainą neįtraukta', pnl=['Santechnikos prietaisai, maišytuvai, baldai', 'Elektros darbai', 'Paslėpti defektai, kurie paaiškėja ardant'], pc='Terminas ir mokėjimas', pcl=['Darbų trukmė: ___ darbo dienų nuo pradžios', 'Mokėjimas: 30 % prieš pradedant, 40 % įpusėjus, 30 % priėmus darbus', 'Papildomi darbai atliekami tik raštu suderinus kainą'], sg=['Rangovas (parašas)', 'Užsakovas (parašas)']),
 'en': dict(file='construction-estimate-template', s=['Quantities', 'Estimate', 'Proposal'], cur='', tax=0,
  yellow='Fill in the yellow cells. Everything else is calculated for you.',
  q=['No.', 'Room', 'Length', 'Width', 'Height', 'Openings, area', 'Floor area', 'Ceiling area', 'Wall area, net', 'Perimeter'], room='Bathroom (example in metres)', total='Total', qh='Room quantities',
  eh='Estimate', ex='PRICES ARE ONLY AN EXAMPLE. Replace them with your own, before tax. Insert new lines between the lines of a section and copy the formulas.',
  e=['No.', 'Work item', 'Unit', 'Quantity', 'Labor per unit', 'Materials per unit', 'Labor', 'Materials', 'Total'],
  sec=[('Demolition and preparation', ['Remove old tiles', 'Carry out and dispose of waste', 'Protect floors and doors']), ('Substrate', ['Prime', 'Level the walls', 'Level the floor']), ('Waterproofing', ['Waterproofing membrane, 2 coats', 'Sealing tape']), ('Finishes', ['Wall tiling', 'Floor tiling', 'Grout and silicone']), ('Completion', ['Final cleaning'])], set='lump sum', m='m',
  sum=['Labor', 'Materials', 'Labor and materials', 'Overhead', 'Profit', 'Contingency', 'Total before tax', 'Sales tax / VAT (enter your rate)', 'Total'],
  ph='Proposal', pf=['Contractor', 'License / tax number', 'Phone, email', 'Client', 'Job address', 'Date', 'Valid until'], pt=['Work section', 'Price before tax'],
  pi='Included in the price', pil=['All work items and materials listed in the estimate', 'Waste removal', 'Final cleaning'], pn='Not included', pnl=['Plumbing fixtures, faucets, furniture', 'Electrical work', 'Hidden defects found during demolition'], pc='Time and payment', pcl=['Duration: ___ working days from the start', 'Payment: 30% before the start, 40% halfway, 30% on completion', 'Extra work only after the price is agreed in writing'], sg=['Contractor (signature)', 'Client (signature)']),
 'ru': dict(file='obrazec-smety', s=['Объёмы', 'Смета', 'Предложение'], cur=' €', tax=.21,
  yellow='Заполняйте жёлтые ячейки. Остальное считается само.',
  q=['№', 'Помещение', 'Длина, м', 'Ширина, м', 'Высота, м', 'Проёмы, м²', 'Пол, м²', 'Потолок, м²', 'Стены без проёмов, м²', 'Периметр, м'], room='Ванная', total='Итого', qh='Объёмы по помещениям',
  eh='Смета работ', ex='ЦЕНЫ — ТОЛЬКО ПРИМЕР. Замените своими, без НДС. Новую работу вставляйте между строками раздела и копируйте формулы.',
  e=['№', 'Работа', 'Ед.', 'Объём', 'Работа за ед.', 'Материалы за ед.', 'Работа', 'Материалы', 'Итого'],
  sec=[('Демонтаж и подготовка', ['Снятие старой плитки', 'Вынос и вывоз мусора', 'Укрытие помещений']), ('Основание', ['Грунтовка', 'Выравнивание стен', 'Выравнивание пола']), ('Гидроизоляция', ['Гидроизоляция, 2 слоя', 'Гидроизоляционная лента']), ('Отделка', ['Укладка плитки на стены', 'Укладка плитки на пол', 'Затирка швов и силикон']), ('Завершение', ['Финальная уборка'])], set='компл.', m='м',
  sum=['Работы', 'Материалы', 'Работы и материалы', 'Накладные расходы', 'Прибыль', 'Резерв', 'Сумма без НДС', 'НДС', 'Сумма с НДС'],
  ph='Коммерческое предложение', pf=['Подрядчик', 'Код предприятия, код НДС', 'Телефон, эл. почта', 'Заказчик', 'Адрес объекта', 'Дата', 'Предложение действует до'], pt=['Группа работ', 'Цена без НДС'],
  pi='В цену входит', pil=['Все работы и материалы, указанные в смете', 'Вывоз мусора', 'Финальная уборка'], pn='В цену не входит', pnl=['Сантехнические приборы, смесители, мебель', 'Электромонтажные работы', 'Скрытые дефекты, обнаруженные при демонтаже'], pc='Срок и оплата', pcl=['Срок работ: ___ рабочих дней с начала', 'Оплата: 30 % до начала, 40 % в середине, 30 % после приёмки', 'Дополнительные работы — только после письменного согласования цены'], sg=['Подрядчик (подпись)', 'Заказчик (подпись)']),
}
# (kiekis: 'all' grindys+sienos, 'w' sienos, 'f' grindys, skaičius; vnt.; darbas; medžiagos)
ROWS = [[('all', 'm2', 20, 0), (1, 'set', 120, 60), (1, 'set', 40, 25)], [('all', 'm2', 1.5, .8), ('w', 'm2', 14, 5), ('f', 'm2', 10, 8)], [(9.3, 'm2', 10, 9), (12.1, 'm', 3, 2.5)], [('w', 'm2', 40, 28), ('f', 'm2', 40, 30), ('all', 'm2', 6, 2)], [(1, 'set', 60, 10)]]
INK, RED, YEL, GREY = '1D1F22', 'C8102E', 'FFF6CC', 'F2F2F0'
thin = Side(style='thin', color='D5D5D0'); box = Border(top=thin, bottom=thin, left=thin, right=thin)
def cell(ws, a, v=None, b=False, fill=None, color=INK, fmt=None, size=11, wrap=False, al=None, bd=True, it=False):
    c = ws[a]
    if v is not None: c.value = v
    c.font = Font(name='Calibri', bold=b, color=color, size=size, italic=it)
    if fill: c.fill = PatternFill('solid', fgColor=fill)
    if fmt: c.number_format = fmt
    c.alignment = Alignment(wrap_text=wrap, vertical='center', horizontal=al)
    if bd: c.border = box
    return c
def page(ws, widths, land=False):
    for i, w in enumerate(widths): ws.column_dimensions[CL(i + 1)].width = w
    ws.sheet_view.showGridLines = False
    ws.page_setup.paperSize = 9; ws.page_setup.orientation = 'landscape' if land else 'portrait'
    ws.page_setup.fitToWidth = 1; ws.page_setup.fitToHeight = 0; ws.sheet_properties.pageSetUpPr.fitToPage = True
for l, t in T.items():
    wb = Workbook(); wb.properties.creator = 'The Estimator'; wb.properties.title = t['eh']
    Q, E, P = wb.active, wb.create_sheet(t['s'][1]), wb.create_sheet(t['s'][2]); Q.title = t['s'][0]
    u2 = 'м²' if l == 'ru' else 'm²'; money = '#,##0.00' + (f'"{t["cur"]}"' if t['cur'] else '')
    qs, es = f"'{t['s'][0]}'!", f"'{t['s'][1]}'!"
    # Kiekiai
    page(Q, [6, 30, 11, 11, 11, 13, 13, 13, 16, 14], True)
    cell(Q, 'A1', t['qh'], True, size=18, bd=False); cell(Q, 'A2', t['yellow'], bd=False, color='666666')
    for i, h in enumerate(t['q']): cell(Q, f'{CL(i+1)}4', h, True, INK, 'FFFFFF', wrap=True, al='center')
    Q.row_dimensions[4].height = 32
    for r in range(5, 17):
        cell(Q, f'A{r}', r - 4, al='center'); ex = {'B': t['room'], 'C': 2.5, 'D': 2, 'E': 2.6, 'F': 1.6} if r == 5 else {}
        for c in 'BCDEF': cell(Q, f'{c}{r}', ex.get(c), fill=YEL, fmt=None if c == 'B' else '0.00')
        cell(Q, f'G{r}', f'=C{r}*D{r}', fmt='0.00;-0.00;'); cell(Q, f'H{r}', f'=C{r}*D{r}', fmt='0.00;-0.00;')
        cell(Q, f'I{r}', f'=2*(C{r}+D{r})*E{r}-F{r}', fmt='0.00;-0.00;'); cell(Q, f'J{r}', f'=2*(C{r}+D{r})', fmt='0.00;-0.00;')
    for c in 'ABCDEF': cell(Q, f'{c}17', t['total'] if c == 'B' else None, True, GREY)
    for c in 'GHIJ': cell(Q, f'{c}17', f'=SUM({c}5:{c}16)', True, GREY, fmt='0.00')
    Q.freeze_panes = 'C5'
    # Sąmata
    page(E, [6, 42, 10, 11, 13, 14, 14, 14, 15], True)
    cell(E, 'A1', t['eh'], True, size=18, bd=False); cell(E, 'A2', t['ex'], True, bd=False, color=RED)
    for i, h in enumerate(t['e']): cell(E, f'{CL(i+1)}4', h, True, INK, 'FFFFFF', wrap=True, al='center')
    E.row_dimensions[4].height = 32
    r, heads, first = 5, [], 5
    for si, (name, items) in enumerate(t['sec']):
        for c in 'ABCDEFGHI': cell(E, f'{c}{r}', None, True, GREY)
        E[f'A{r}'].value = si + 1; E[f'B{r}'].value = name; hr = r; heads.append(r); r += 1
        for ii, item in enumerate(items):
            q, un, w, m = ROWS[si][ii]
            q = {'all': f'={qs}G17+{qs}I17', 'w': f'={qs}I17', 'f': f'={qs}G17'}.get(q, q)
            cell(E, f'A{r}', f'{si+1}.{ii+1}', al='center'); cell(E, f'B{r}', item, fill=YEL, wrap=True); cell(E, f'C{r}', {'m2': u2, 'set': t['set'], 'm': t['m']}[un], fill=YEL, al='center')
            cell(E, f'D{r}', q, fill=YEL, fmt='#,##0.00'); cell(E, f'E{r}', w, fill=YEL, fmt=money); cell(E, f'F{r}', m, fill=YEL, fmt=money)
            cell(E, f'G{r}', f'=D{r}*E{r}', fmt=money); cell(E, f'H{r}', f'=D{r}*F{r}', fmt=money); cell(E, f'I{r}', f'=G{r}+H{r}', fmt=money); r += 1
        E[f'I{hr}'].value = f'=SUM(I{hr+1}:I{r-1})'; E[f'I{hr}'].number_format = money
    last = r - 1; r += 1; b = r
    pct = [None, None, None, .15, .10, .10, None, t['tax'], None]
    fm = [f'=SUM(G{first}:G{last})', f'=SUM(H{first}:H{last})', f'=I{b}+I{b+1}', f'=I{b+2}*H{b+3}', f'=(I{b+2}+I{b+3})*H{b+4}', f'=I{b+2}*H{b+5}', f'=SUM(I{b+2}:I{b+5})', f'=I{b+6}*H{b+7}', f'=I{b+6}+I{b+7}']
    for i, n in enumerate(t['sum']):
        k = r + i; bold = i in (2, 6, 8); E.merge_cells(f'E{k}:G{k}')
        for c in 'EFG': cell(E, f'{c}{k}', None, bold, GREY if bold else None)
        E[f'E{k}'].value = n
        cell(E, f'H{k}', pct[i], bold, YEL if pct[i] is not None else (GREY if bold else None), fmt='0.0%'); cell(E, f'I{k}', fm[i], bold, GREY if bold else None, fmt=money, color=RED if i == 8 else INK)
    E.freeze_panes = 'C5'; E.print_title_rows = '4:4'
    # Pasiūlymas
    page(P, [34, 40, 20])
    cell(P, 'A1', t['ph'], True, size=20, bd=False); r = 3
    for n in t['pf']:
        cell(P, f'A{r}', n, True); P.merge_cells(f'B{r}:C{r}'); cell(P, f'B{r}', None, fill=YEL); cell(P, f'C{r}', None, fill=YEL); r += 1
    r += 1; P.merge_cells(f'A{r}:B{r}')
    for c, v in (('A', t['pt'][0]), ('B', None), ('C', t['pt'][1])): cell(P, f'{c}{r}', v, True, INK, 'FFFFFF')
    r += 1
    for h in heads:
        P.merge_cells(f'A{r}:B{r}'); cell(P, f'A{r}', f'={es}B{h}'); cell(P, f'B{r}'); cell(P, f'C{r}', f'=IF({es}I{b+2}=0,0,{es}I{h}/{es}I{b+2}*{es}I{b+6})', fmt=money); r += 1
    for i, off in ((6, 6), (7, 7), (8, 8)):
        P.merge_cells(f'A{r}:B{r}'); cell(P, f'A{r}', t['sum'][i].split(' (')[0], i != 7, GREY); cell(P, f'B{r}', None, fill=GREY); cell(P, f'C{r}', f'={es}I{b+off}', i != 7, GREY, fmt=money, color=RED if i == 8 else INK); r += 1
    for head, rows in ((t['pi'], t['pil']), (t['pn'], t['pnl']), (t['pc'], t['pcl'])):
        r += 1; cell(P, f'A{r}', head, True, size=13, bd=False); r += 1
        for x in rows: P.merge_cells(f'A{r}:C{r}'); cell(P, f'A{r}', x, fill=YEL, wrap=True); cell(P, f'B{r}', None, fill=YEL); cell(P, f'C{r}', None, fill=YEL); r += 1
    r += 2; cell(P, f'A{r}', t['sg'][0] + ' ______________', bd=False); cell(P, f'B{r}', '        ' + t['sg'][1] + ' ______________', bd=False)
    wb.active = 1
    for w in wb: w.sheet_view.tabSelected = w is E
    os.makedirs(os.path.join(ROOT, 'files'), exist_ok=True); wb.save(os.path.join(ROOT, 'files', t['file'] + '.xlsx'))
print('ok')
