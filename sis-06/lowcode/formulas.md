# ClubSeat — low-code configuration (formulas of row 4 of sheet `Requests`)

Exported from `clubseat.ods` with openpyxl so the rules can be read in a diff. Every row 2–31 has the same formulas with its own row number.

| Column | Meaning | Formula (row 4) |
| --- | --- | --- |
| C | Clean name | `=IF(AND(A4="",B4=""),"",TRIM(A4))` |
| D | Name OK | `=IF(AND(A4="",B4=""),"",AND(LEN(C4)>=2,LEN(C4)<=30))` |
| E | Seats OK | `=IF(AND(A4="",B4=""),"",IF(ISNUMBER(B4),AND(B4=INT(B4),B4>=1,B4<=4),FALSE()))` |
| F | Duplicate | `=IF(AND(A4="",B4=""),"",SUMPRODUCT((C$1:C3=C4)*(H$1:H3="CONFIRMED"))>0)` |
| G | Seats left before | `=IF(AND(A4="",B4=""),"",$M$2-SUMIF(H$1:H3,"CONFIRMED",B$1:B3))` |
| H | Status | `=IF(AND(A4="",B4=""),"",IF(NOT(D4),"REJECTED",IF(NOT(E4),"REJECTED",IF(F4,"REJECTED",IF(G4=0,"REJECTED",IF(B4>G4,"REJECTED","CONFIRMED"))))))` |
| I | Message | `=IF(AND(A4="",B4=""),"",IF(NOT(D4),"Enter a name of 2 to 30 characters",IF(NOT(E4),"Choose 1 to 4 seats",IF(F4,C4&" already has a reservation",IF(G4=0,"The event is full",IF(B4>G4,"Only "&G4&" seat(s) left","Reserved "&B4&" seat(s) for "&C4&". Seats left: "&(G4-B4)))))))` |
| J | Seats left after | `=IF(AND(A4="",B4=""),"",IF(H4="CONFIRMED",G4-B4,G4))` |

`M2` holds the capacity (20). Columns A and B are the only inputs.
