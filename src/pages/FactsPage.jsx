import CatFactsPanel from '../components/CatFactsPanel.jsx'
import requireAuth from '../hocs/requireAuth.jsx'

// Панель та же, что и раньше, только закрыта от гостей через requireAuth.
function FactsContent() {
  return <CatFactsPanel title="Факты о котах" subtitle="Нажмите кнопку — Redux сходит в API и покажет результат в плашке." />
}

const FactsPage = requireAuth(FactsContent, { name: 'FactsPage' })

export default FactsPage
