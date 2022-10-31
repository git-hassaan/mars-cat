$(function () {
    var mark = function () {
        var sourceText = $("#searchSourceText").val();
        var targetText = $("#searchTargetText").val();
        var opt = {
            'separateWordSearch': false,
            diacritics: true,
            accuracy: "complementary",
            debug: false
        }
        $(".sourceText").unmark({
            done: function () {
                $(".sourceText").mark(sourceText, opt);
            }
        });
        $(".targetText").unmark({
            done: function () {
                $(".targetText").mark(targetText, opt);
            }
        });
    };
    $("#searchSourceText").on("input", mark);
    $("#searchTargetText").on("input", mark);
});