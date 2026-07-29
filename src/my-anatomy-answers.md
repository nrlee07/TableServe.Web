Word bank: named import · named export · default export · interface · property ·
union type · type annotation · primitive type · array type · type argument (generic) ·
constant · object · method · function · function component · arrow function ·
function call · method call · parameter · argument · local variable · hook · JSX element

### Specimen A — staff/IStaff.ts

| # | Token | What it is |
|---|---|---|
| ① | `export` | |                          Named export
| ② | `IStaff` | |                          Interface
| ③ | `id` | |                              Property                        
| ④ | `number | undefined` | |              Union Type                    
| ⑤ | `string` | |                          Type Annotation
| ⑥ | `boolean` | |                         Primitive Type            

### Specimen B — staff/StaffAPI.ts

| # | Token | What it is |                          
|---|---|---|
| ① | `import { IStaff }` | |               Named import
| ② | `url` | |                             Constant                    
| ③ | `staffAPI` | |                        Object
| ④ | `list` | |                            Method    
| ⑤ | `Promise<IStaff[]>` | |               Type Argument (Generic)
| ⑥ | `IStaff[]` | |                        Array Type
| ⑦ | `fetch(url)` | |                      Function Call
| ⑧ | `url` (in fetch(url)) | |             Argument
| ⑨ | `.then(...)` | |                      Method Call
| ⑩ | `(response) => ...` | |               Arrow Function

### Specimen C — staff/StaffPage.tsx

| # | Token | What it is |
|---|---|---|
| ① | `import { useEffect, useState }` | |  Named Import
| ② | `StaffPage` | |                       Function Component
| ③ | `useState<IStaff[]>([])` | |          Function Call
| ④ | `<IStaff[]>` | |                      Type Argument (Generic)
| ⑤ | `loadStaff` | |                       Function
| ⑥ | `data` | |                            Local Variable
| ⑦ | `staffAPI.list()` | |                 Method Call
| ⑧ | `setStaff(data)` | |                  Function Call
| ⑨ | `useEffect(() => {...}, [])` | |      Function Call
| ⑩ | `<section>` | |                       JSX Element
| ⑪ | `staff.map(...)` | |                  Method Call
| ⑫ | `staffMember` | |                     Arrow Function
| ⑬ | `export default StaffPage` | |        Default Export