const styles = {
    layout: {
        minHeight: '100vh',
    },
    header: {
        padding: '0 50px',
        background: 'linear-gradient(to right, rgba(255,0,0,1), rgba(255,127,0,1), rgba(255,255,0,1), rgba(0,255,0,1), rgba(0,0,255,1), rgba(75,0,130,1), rgba(139,0,255,1))',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    footer: {
        padding: '0 50px',
        background: "linear-gradient(90deg, rgba(246,83,39,1) 0%, rgba(147,27,252,.95) 50%, rgba(246,83,39,1) 100%)",
        height: '64px',
        color: "white",
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    content: {
        padding: '0 50px',
        backgroundColor: '#ffa0a0ff',
        height: 'calc(100vh - 128px)',
    },
    sider: {
        padding: '0 50px',
        backgroundColor: '#fff',
        height: 'calc(100vh - 128px)',
    }
}

export default styles