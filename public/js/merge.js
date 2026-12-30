
// █▀█ █▀▄ █▀▀   █▀▄▀█ █▀▀ █▀█ █▀▀ █▀▀ █▀█   ░░█ ▄▀█ █░█ ▄▀█ █▀▀ █▀█ █ █▀█ ▀█▀   █▀▀ █▀█ █▀▄ █▀▀
// █▀▀ █▄▀ █▀░   █░▀░█ ██▄ █▀▄ █▄█ ██▄ █▀▄   █▄█ █▀█ ▀▄▀ █▀█ █▄▄ █▀▄ █ █▀▀ ░█░   █▄▄ █▄█ █▄▀ ██▄

// The list on screen is the source of truth. Whenever it changes (add, delete,
// drag to reorder), the file input is rebuilt in the same order, so the server
// merges the PDFs in exactly the order shown.

(function () {
	var input = document.querySelector('input[name="pdfs"]');
	var list = document.getElementById('pdf-list');
	var pdfHead = document.querySelector('.pdfhead');

	// Each entry: { id, file, url }
	var entries = [];
	var nextId = 1;

	function fileKey(file) {
		return file.name + '|' + file.size + '|' + file.lastModified;
	}

	function syncInput() {
		var dt = new DataTransfer();
		entries.forEach(function (entry) {
			dt.items.add(entry.file);
		});
		input.files = dt.files;
	}

	function render() {
		list.innerHTML = '';

		if (entries.length === 0) {
			pdfHead.innerHTML = '';
			return;
		}

		if (!pdfHead.querySelector('h1')) {
			pdfHead.innerHTML =
				'<h1>Selected PDFs</h1>' +
				'<p class="text-muted mb-0">Drag files to change the merge order</p>';
		}

		entries.forEach(function (entry, index) {
			var li = document.createElement('li');
			li.className = 'list-group-item d-flex justify-content-between align-items-center pdf-item';
			li.dataset.id = entry.id;

			var left = document.createElement('div');
			left.className = 'd-flex align-items-center';

			var handle = document.createElement('span');
			handle.className = 'drag-handle';
			handle.title = 'Drag to reorder';
			handle.textContent = '\u2630';

			var order = document.createElement('span');
			order.className = 'pdf-order';
			order.textContent = (index + 1) + '.';

			var a = document.createElement('a');
			a.textContent = entry.file.name;
			a.href = entry.url;
			a.target = '_blank';
			a.style.textDecoration = 'none';

			left.appendChild(handle);
			left.appendChild(order);
			left.appendChild(a);

			var button = document.createElement('button');
			button.type = 'button';
			button.textContent = 'Delete';
			button.className = 'btn btn-danger ml-2';
			button.addEventListener('click', function () {
				URL.revokeObjectURL(entry.url);
				entries = entries.filter(function (e) { return e.id !== entry.id; });
				syncInput();
				render();
			});

			li.appendChild(left);
			li.appendChild(button);
			list.appendChild(li);
		});
	}

	input.addEventListener('change', function () {
		// Picking files again adds to the list instead of replacing it.
		var existing = {};
		entries.forEach(function (e) { existing[fileKey(e.file)] = true; });

		Array.prototype.forEach.call(input.files, function (file) {
			if (existing[fileKey(file)]) return;
			existing[fileKey(file)] = true;
			entries.push({ id: String(nextId++), file: file, url: URL.createObjectURL(file) });
		});

		syncInput();
		render();
	});

	Sortable.create(list, {
		animation: 150,
		ghostClass: 'pdf-item-ghost',
		chosenClass: 'pdf-item-chosen',
		filter: 'button',
		preventOnFilter: false,
		onEnd: function () {
			var byId = {};
			entries.forEach(function (e) { byId[e.id] = e; });
			entries = Array.prototype.map.call(list.children, function (li) {
				return byId[li.dataset.id];
			});
			syncInput();
			render();
		}
	});
})();

// █▀█ █▀▄ █▀▀   █▀▄▀█ █▀▀ █▀█ █▀▀ █▀▀ █▀█   ░░█ ▄▀█ █░█ ▄▀█ █▀▀ █▀█ █ █▀█ ▀█▀   █▀▀ █▀█ █▀▄ █▀▀   █▀▀ █▄░█ █▀▄
// █▀▀ █▄▀ █▀░   █░▀░█ ██▄ █▀▄ █▄█ ██▄ █▀▄   █▄█ █▀█ ▀▄▀ █▀█ █▄▄ █▀▄ █ █▀▀ ░█░   █▄▄ █▄█ █▄▀ ██▄   ██▄ █░▀█ █▄▀
