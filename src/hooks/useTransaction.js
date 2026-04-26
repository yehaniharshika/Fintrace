import { useState, useCallback, useMemo } from 'react'
import { ACCOUNTS } from '../data/accounts'
import { TEMPLATES } from '../data/templates'

const makeLine = () => ({
  id: `l-${Date.now()}-${Math.random().toString(36).slice(2,5)}`,
  accountCode: '', memo: '', amount: '',
})

const todayStr = () => {
  const d = new Date()
  const mm = String(d.getMonth()+1).padStart(2,'0')
  const dd = String(d.getDate()).padStart(2,'0')
  const yy = String(d.getFullYear()).slice(2)
  return `${mm}/${dd}/${yy}`
}

const genNo = () => `${Math.floor(60000+Math.random()*9999)}A`

export function useTransaction() {
  const [txnNo]  = useState(genNo)
  const [date, setDate]       = useState(todayStr)
  const [detail, setDetail]   = useState('')
  const [autoPost, setAutoPost] = useState(false)
  const [mimicCat, setMimicCat]   = useState('All')
  const [mimicName, setMimicName] = useState('')
  const [debitLines,  setDebitLines]  = useState([makeLine()])
  const [creditLines, setCreditLines] = useState([makeLine()])

  const drTotal = useMemo(
    () => debitLines.reduce((s,l) => s+(parseFloat(l.amount)||0), 0), [debitLines])
  const crTotal = useMemo(
    () => creditLines.reduce((s,l) => s+(parseFloat(l.amount)||0), 0), [creditLines])
  const difference = parseFloat((drTotal - crTotal).toFixed(2))
  const isBalanced  = difference === 0 && drTotal > 0

  const updateLine = useCallback((side, idx, field, value) => {
    const set = side === 'debit' ? setDebitLines : setCreditLines
    set(prev => prev.map((l,i) => i===idx ? {...l,[field]:value} : l))
  },[])

  const addLine = useCallback((side) => {
    const set = side === 'debit' ? setDebitLines : setCreditLines
    set(prev => [...prev, makeLine()])
  },[])

  const removeLine = useCallback((side, id) => {
    const set = side === 'debit' ? setDebitLines : setCreditLines
    set(prev => prev.length > 1 ? prev.filter(l=>l.id!==id) : prev)
  },[])

  const clearAll = useCallback(() => {
    setDetail(''); setMimicName(''); setMimicCat('All')
    setAutoPost(false)
    setDebitLines([makeLine()]); setCreditLines([makeLine()])
  },[])

  const reverseEntries = useCallback(() => {
    setDebitLines(d => { let c; setCreditLines(cr=>{c=cr; return d}); return c })
  },[])

  const mimicCategories = useMemo(() =>
    ['All', ...new Set(TEMPLATES.map(t=>t.category))], [])

  const mimicNames = useMemo(() =>
    mimicCat==='All' ? TEMPLATES.map(t=>t.name)
    : TEMPLATES.filter(t=>t.category===mimicCat).map(t=>t.name), [mimicCat])

  const applyMimic = useCallback((name) => {
    setMimicName(name)
    const t = TEMPLATES.find(x=>x.name===name)
    if (!t) return
    if (t.defaultDetail) setDetail(t.defaultDetail)
    const da = ACCOUNTS.find(a=>a.id===t.debitAccountId)
    const ca = ACCOUNTS.find(a=>a.id===t.creditAccountId)
    if (da) setDebitLines([{...makeLine(), accountCode: da.code}])
    if (ca) setCreditLines([{...makeLine(), accountCode: ca.code}])
  },[])

  return {
    txnNo, date, setDate, detail, setDetail,
    autoPost, setAutoPost,
    mimicCat, setMimicCat, mimicName, setMimicName: applyMimic,
    mimicCategories, mimicNames,
    debitLines, creditLines,
    updateLine, addLine, removeLine,
    drTotal, crTotal, difference, isBalanced,
    clearAll, reverseEntries,
  }
}