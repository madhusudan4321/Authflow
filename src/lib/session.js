//store active sessions in server memory
const sessions = new Map();

export function createSession(userData){
    const sessionId = crypto.randomUUID();
    sessions.set(sessionId,{
        ...userData,
        createdAt: new Date().toISOString(),
    });
    return sessionId;
}

//get userdata using the session ID
export function getSession(sessionId){
    return sessionId.get(sessionId) || null;
}


//delete the session on logout
export function deleteSession(sessionId){
    sessionId.delete(sessionId);
}

