export class LocalStorageUtils {
    
    private isBrowser(): boolean {
        return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
    }

    public obterUsuario() {
        if (!this.isBrowser()) {
            console.warn('localStorage não está disponível (SSR)');
            return null;
        }
        
        try {
            const user = localStorage.getItem('devio.user');
            return user ? JSON.parse(user) : null;
        } catch (error) {
            console.error('Erro ao acessar localStorage:', error);
            return null;
        }
    }

    public salvarDadosLocaisUsuario(response: any) {
        if (!this.isBrowser()) return;
        
        try {
            this.salvarTokenUsuario(response.accessToken);
            this.salvarUsuario(response.userToken);
        } catch (error) {
            console.error('Erro ao salvar dados no localStorage:', error);
        }
    }

    public limparDadosLocaisUsuario() {
        if (!this.isBrowser()) return;
        
        try {
            localStorage.removeItem('devio.token');
            localStorage.removeItem('devio.user');
        } catch (error) {
            console.error('Erro ao limpar localStorage:', error);
        }
    }

    public obterTokenUsuario(): string | null {
        if (!this.isBrowser()) return null;
        
        try {
            return localStorage.getItem('devio.token');
        } catch (error) {
            console.error('Erro ao obter token do localStorage:', error);
            return null;
        }
    }

    public salvarTokenUsuario(token: string) {
        if (!this.isBrowser()) return;
        
        try {
            localStorage.setItem('devio.token', token);
        } catch (error) {
            console.error('Erro ao salvar token no localStorage:', error);
        }
    }

    public salvarUsuario(user: string) {
        if (!this.isBrowser()) return;
        
        try {
            localStorage.setItem('devio.user', JSON.stringify(user));
        } catch (error) {
            console.error('Erro ao salvar usuário no localStorage:', error);
        }
    }
}