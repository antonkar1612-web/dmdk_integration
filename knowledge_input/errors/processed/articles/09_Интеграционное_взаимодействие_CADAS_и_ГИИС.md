# Интеграционное_взаимодействие_CADAS_и_ГИИС

## Переходы между этапами обработки (phase) для партий драгоценных камней в ГИИС ДМДК

<table>
<colgroup>
<col style="width: 18%" />
<col style="width: 25%" />
<col style="width: 18%" />
<col style="width: 26%" />
<col style="width: 11%" />
</colgroup>
<tbody>
<tr class="odd">
<td><strong>Этап (phase)</strong></td>
<td><strong>Предыдущие этапы (откуда приходит)</strong></td>
<td><strong>Следующие этапы (куда уходит)</strong></td>
<td><strong>Способ перехода</strong></td>
<td><strong>Примечания</strong></td>
</tr>
<tr class="even">
<td><p><strong>SORTING_GEMS</strong></p>
<p>Сортировка ДК</p></td>
<td>— (первичная постановка)</td>
<td>DOMESTIC_TURNOVER</td>
<td>Автоматически после подписания акта ГК сортировки</td>
<td>Камни проходят сортировку и госконтроль, после чего вводятся в свободный оборот</td>
</tr>
<tr class="odd">
<td><p><strong>IMPORT</strong> </p>
<p>Ввоз на территорию РФ</p></td>
<td>EXPORT (при реимпорте)<br />
DUTY_FREE_TRADE (при ввозе из duty-free)</td>
<td>DOMESTIC_TURNOVER<br />
EXPORT (при реэкспорте временного ввоза)</td>
<td>→ DOMESTIC_TURNOVER: автоматически после акта ГК (выпуск для внутреннего потребления)<br />
→ EXPORT: подача заявления на ГК с процедурой «Реэкспорт»</td>
<td>Временный ввоз с последующим реэкспортом, либо ввоз для свободного обращения</td>
</tr>
<tr class="even">
<td><p><strong>DOMESTIC_TURNOVER</strong></p>
<p>Оборот на территории РФ</p></td>
<td>SORTING_GEMS<br />
IMPORT<br />
GEMS_TREATMENT<br />
BUYING_UP<br />
COMMISSION_TRAIDING<br />
PAWNSHOP</td>
<td>GEMS_TREATMENT<br />
EXPORT<br />
OTHER_USE<br />
DUTY_FREE_TRADE</td>
<td>→ GEMS_TREATMENT: через API (SendBatch) или перевод в обработку в ЛК<br />
→ EXPORT: подача заявления на ГК при вывозе<br />
→ OTHER_USE: через API (SendBatch) или акт списания<br />
→ DUTY_FREE_TRADE: подача заявления на ГК с процедурой «Беспошлинная торговля» + спецификация в МБТ</td>
<td>Камни в свободном обращении; все дальнейшие операции инициируются пользователем</td>
</tr>
<tr class="odd">
<td><p><strong>GEMS_TREATMENT</strong></p>
<p>Обработка ДК</p></td>
<td>DOMESTIC_TURNOVER</td>
<td>DOMESTIC_TURNOVER<br />
OTHER_USE</td>
<td>→ DOMESTIC_TURNOVER: автоматически при регистрации готовой продукции (огранённых камней, порошков)<br />
→ OTHER_USE: автоматически при регистрации технологических потерь/отходов как партий с этапом OTHER_USE</td>
<td>Этап активной обработки; после завершения обработки камни возвращаются в оборот</td>
</tr>
<tr class="even">
<td><p><strong>EXPORT</strong></p>
<p>Вывоз с территории РФ</p></td>
<td>DOMESTIC_TURNOVER<br />
IMPORT (временный ввоз)<br />
DUTY_FREE_TRADE</td>
<td><p>IMPORT (при реимпорте временного вывоза)<br />
 </p>
<p><em>Терминальный этап (нет обязательного следующего)</em></p></td>
<td>→ IMPORT: подача заявления на ГК с процедурой «Реимпорт»</td>
<td>При временном вывозе возможно возвращение; при постоянном экспорте – конечная точка</td>
</tr>
<tr class="odd">
<td><p><strong>BUYING_UP</strong></p>
<p>Скупка</p></td>
<td>— (первичная постановка при приёме от ФЛ)</td>
<td>DOMESTIC_TURNOVER</td>
<td>Автоматически после подписания квитанции и ввода в оборот</td>
<td>Камни, скупленные у физических лиц, вводятся в оборот для дальнейшей реализации</td>
</tr>
<tr class="even">
<td><strong>COMMISSION_TRAIDING</strong> Комиссионная торговля</td>
<td>— (первичная постановка при приёме на комиссию)</td>
<td>DOMESTIC_TURNOVER</td>
<td>При возврате нереализованного товара комитенту (через API или ЛК)</td>
<td>Камни возвращаются владельцу в свободный оборот</td>
</tr>
<tr class="odd">
<td><p><strong>PAWNSHOP</strong></p>
<p>Ломбард</p></td>
<td>— (первичная постановка при залоге)</td>
<td>DOMESTIC_TURNOVER</td>
<td>При погашении займа или после ввода в оборот (после обращения взыскания) через API (SendOperation)</td>
<td>Камни выходят из залогового статуса в оборот</td>
</tr>
<tr class="even">
<td><p><strong>DUTY_FREE_TRADE</strong></p>
<p>Беспошлинная торговля</p></td>
<td>DOMESTIC_TURNOVER</td>
<td>IMPORT<br />
EXPORT</td>
<td>→ IMPORT: подача заявления на ГК с процедурой «Выпуск для внутреннего потребления»<br />
→ EXPORT: подача заявления на ГК с процедурой «Экспорт»</td>
<td>Камни, реализуемые в магазинах беспошлинной торговли, могут быть ввезены обратно в РФ либо окончательно вывезены</td>
</tr>
<tr class="odd">
<td><p><strong>OTHER_USE</strong></p>
<p>Прочее использование</p></td>
<td>DOMESTIC_TURNOVER<br />
GEMS_TREATMENT</td>
<td>— (терминальный этап)</td>
<td>← DOMESTIC_TURNOVER: через API (SendBatch) или акт списания<br />
← GEMS_TREATMENT: автоматически при регистрации технологических потерь/отходов</td>
<td>Камни списаны и полностью выведены из оборота</td>
</tr>
</tbody>
</table>
