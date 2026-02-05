import styles from '../page.module.css';

export const metadata = {
    title: "WebX Admin",
};

export default function Admin() {
    // Mock Data
    const leads = [
        { id: 1, email: "john@example.com", url: "https://example.com", date: "2023-10-25" },
        { id: 2, email: "sarah@business.com", url: "https://mybusiness.com", date: "2023-10-26" },
    ];

    return (
        <main className={styles.main}>
            <header className={styles.header}>
                <div className="container">
                    <h1 className={styles.logo}>WebX <span className="text-accent">Admin</span></h1>
                </div>
            </header>

            <div className="container" style={{ padding: '40px 20px' }}>
                <h2 style={{ marginBottom: '20px' }}>Recent Leads</h2>

                <div className="card">
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid #333' }}>
                                <th style={{ padding: '12px' }}>Date</th>
                                <th style={{ padding: '12px' }}>Email</th>
                                <th style={{ padding: '12px' }}>Scanned URL</th>
                                <th style={{ padding: '12px' }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {leads.map(lead => (
                                <tr key={lead.id} style={{ borderBottom: '1px solid #222' }}>
                                    <td style={{ padding: '12px', color: '#888' }}>{lead.date}</td>
                                    <td style={{ padding: '12px' }}>{lead.email}</td>
                                    <td style={{ padding: '12px', color: '#FF6500' }}>{lead.url}</td>
                                    <td style={{ padding: '12px' }}>
                                        <button style={{ background: '#222', color: 'white', padding: '6px 12px', borderRadius: '4px', border: '1px solid #333' }}>
                                            View Report
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    );
}
