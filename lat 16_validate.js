$(document).ready(function() {
    
  function loadData() {
    $.ajax({
      url: 'read.php',
      type: 'GET',
      success: function(response) {
        $('#dataDemo').html(response);
        $('#formDemo').hide();
      }
    });
  }
  loadData(); 

  $(document).on('click', '.addBtn', function() {
    $('#formDemo').show();
  });

  function validateForm() {
    let isValid = true;
    let nama = $('#name').val();
    let email = $('#email').val();

    if (nama === "") {
      $('#errorName').html('Nama harus diisi.');
      isValid = false;
    } else {
      $('#errorName').html('');
    }

    if (email === "") {
      $('#errorEmail').html('Email harus diisi.');
      isValid = false;
    } else {
      $('#errorEmail').html('');
    }

    return isValid;
  }

  $('#formDemo').on('submit', function(e) {
    e.preventDefault();
    if (validateForm()) {
      var formData = $(this).serialize();
      $.ajax({
        url: 'create.php',
        type: 'POST',
        data: formData,
        success: function(response) {
          $('#statusMessage').html(response).css({
            'background-color': 'green',
            'color': 'white'
          }).fadeIn();
          $('#formDemo')[0].reset();
          loadData();
        }
      });
      setTimeout(function() {
        $('#statusMessage').fadeOut();
      }, 5000);
    }
  });

  $(document).on('click', '.editBtn', function() {
    $('#formDemo').show();
    $('#id').val($(this).data('id'));
    $('#name').val($(this).data('name'));
    $('#email').val($(this).data('email'));
  });

  $(document).on('click', '.deleteBtn', function() {
    var id = $(this).data('id');
    if (confirm('Anda yakin ingin menghapus data ini?')) {
      $.ajax({
        url: 'delete.php',
        type: 'POST',
        data: { id: id },
        success: function(response) {
          $('#statusMessage').html(response);
          loadData();
        }
      });
    }
  });
});
