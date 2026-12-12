var Socket = function(game, namespace) {
	this.namespace = namespace || 'game';
	this.socket = io('/'+ this.namespace);
	
	if (game) {
		game.debug('Connecting...');
	}
	
	return this.socket;
};
