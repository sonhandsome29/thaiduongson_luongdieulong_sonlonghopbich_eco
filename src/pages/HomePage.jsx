import FigmaHomepage from '../components/FigmaHomepage'
import useEcommerceStore from '../hooks/useEcommerceStore'

function HomePage() {
  const store = useEcommerceStore()

  return <FigmaHomepage currentUser={store.currentUser} onLogout={store.logout} session={store.session} />
}

export default HomePage
