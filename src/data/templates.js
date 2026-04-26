export const TEMPLATE_CATEGORIES = ['All','Utilities','Payroll','Overhead','Banking','IT']

export const TEMPLATES = [
  { id:'t1', name:'Monthly Telephone Bill',      category:'Utilities', defaultDetail:'Monthly telephone & internet payment', debitAccountId:'550PHN', creditAccountId:'200BNK' },
  { id:'t2', name:'Monthly Electricity Bill',    category:'Utilities', defaultDetail:'Monthly electricity charges',          debitAccountId:'550ELC', creditAccountId:'200BNK' },
  { id:'t3', name:'Staff Salaries',              category:'Payroll',   defaultDetail:'Monthly staff salary payment',         debitAccountId:'300SAL', creditAccountId:'200BNK' },
  { id:'t4', name:'Office Rent',                 category:'Overhead',  defaultDetail:'Monthly office rent payment',          debitAccountId:'550RNT', creditAccountId:'200BNK' },
  { id:'t5', name:'Bank Service Charges',        category:'Banking',   defaultDetail:'Bank monthly service charges',         debitAccountId:'550BNK', creditAccountId:'200BNK' },
  { id:'t6', name:'Computer Equipment Purchase', category:'IT',        defaultDetail:'Purchase of computer equipment',       debitAccountId:'144CMP', creditAccountId:'200BNK' },
  { id:'t7', name:'Travel & Transport',          category:'Overhead',  defaultDetail:'Staff travel reimbursement',           debitAccountId:'550TRV', creditAccountId:'100CSH' },
  { id:'t8', name:'Advertisement Campaign',      category:'Overhead',  defaultDetail:'Marketing & advertisement campaign',   debitAccountId:'550ADV', creditAccountId:'200BNK' },
]