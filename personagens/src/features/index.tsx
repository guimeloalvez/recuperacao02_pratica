import { useQuery } from '@tanstack/react-query'

function Teste() {
  const {data: persons} = useQuery({
    queryKey: ['repoData'],
    queryFn: 
    async () => {
      const response = await fetch(
        'https://swapi.info/api/people',
      )
      if (!response.ok) throw new Error('Falha para pegar os dados da API')
      return response.json()
    },
  })
}