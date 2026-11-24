
export async function GET(request) {
    try {
        const url = new URL(request.url)

        const type = url.searchParams.get('type')
        const lat = url.searchParams.get('lat')
        const lon = url.searchParams.get('lon')

        const apiKey = process.env.OPENWEATHER_API_KEY

        if (!apiKey) {
            return Response.json(
                { error: 'API key is missing' },
                { status: 500 }
            )
        }

        if (!lat || !lon || !['current', 'forecast'].includes(type)) {
            return Response.json(
                { error: 'Invalid request' },
                { status: 400 }
            )
        }

        const endpoint = type === 'current' ? 'weather' : 'forecast'

        const apiURL = `https://api.openweathermap.org/data/2.5/${endpoint}?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`

        const response = await fetch(apiURL)
        const data = await response.json()

        return Response.json(data, {
            status: response.status
        })

    } catch (error) {
        console.error('Weather API error:', error)

        return Response.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}
